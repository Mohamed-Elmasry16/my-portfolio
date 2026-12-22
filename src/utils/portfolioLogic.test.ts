import test from 'node:test';
import assert from 'node:assert/strict';
import { PROFILE, PROJECTS } from '../data/portfolioData';
import {
  buildRouteUrl,
  buildWeb3FormsPayload,
  clampLensCoords,
  computeActiveHomeTab,
  computeAutoScanPoint,
  computeHeroParallax,
  computeNavbarVisibility,
  createGuestbookEntry,
  DEFAULT_GUESTBOOK_ENTRIES,
  filterProjectsByCategory,
  formatChapterTime,
  getActiveChapterIndex,
  getNextProject,
  getProjectBySlug,
  hasProjectVideo,
  loadGuestbookEntries,
  nextHeroStage,
  parseRoute,
  persistGuestbookEntries,
  submitContactToWeb3Forms,
  toggleActiveVideoSlug,
  validateContactInput,
  validateGuestbookInput,
  WEB3FORMS_ENDPOINT,
} from './portfolioLogic';
import {
  buildD1QueryUrl,
  DEFAULT_D1_DATABASE_ID,
  fetchGuestbookFromD1,
  insertGuestbookIntoD1,
  resetTableReadyForTests,
  resolveD1Config,
  validateGuestbookPayload,
} from '../server/d1Guestbook';

test('parseRoute and buildRouteUrl handle home, portfolio tabs, and project slugs', () => {
  assert.deepEqual(parseRoute('/'), { page: 'home', section: undefined });
  assert.deepEqual(parseRoute('/', '', '#about'), { page: 'home', section: 'about' });
  assert.deepEqual(parseRoute('/portfolio', '?tab=certificates'), {
    page: 'portfolio',
    tab: 'certificates',
  });
  assert.deepEqual(parseRoute('/portfolio', '?tab=tools'), {
    page: 'portfolio',
    tab: 'tools',
  });
  assert.deepEqual(parseRoute('/portfolio', '?tab=unknown'), {
    page: 'portfolio',
    tab: 'projects',
  });
  assert.deepEqual(parseRoute('/project/estitio-ai'), {
    page: 'project',
    slug: 'estitio-ai',
  });

  assert.equal(buildRouteUrl({ page: 'portfolio', tab: 'projects' }), '/portfolio');
  assert.equal(buildRouteUrl({ page: 'portfolio', tab: 'tools' }), '/portfolio?tab=tools');
  assert.equal(buildRouteUrl({ page: 'project', slug: 'recovera-copilot' }), '/project/recovera-copilot');
});

test('getProjectBySlug and getNextProject cycle through all 12 projects cleanly', () => {
  assert.equal(PROJECTS.length, 12);

  const estitio = getProjectBySlug('estitio-ai');
  assert.ok(estitio);
  assert.equal(estitio.title, 'Estitio Real Estate AI');

  const next = getNextProject('estitio-ai');
  assert.equal(next.slug, 'recovera-copilot');

  const toBi = getNextProject('ml-from-scratch');
  assert.equal(toBi.slug, 'flight-reliability-bi');

  const wrapped = getNextProject('excel-churn-dashboard');
  assert.equal(wrapped.slug, 'estitio-ai');
});

test('filterProjectsByCategory filters All, AI & Agents, Research & ML, and BI & Analytics accurately', () => {
  assert.equal(filterProjectsByCategory(PROJECTS, 'All').length, 12);
  assert.equal(filterProjectsByCategory(PROJECTS, 'AI & Agents').length, 4);
  assert.equal(filterProjectsByCategory(PROJECTS, 'Research & ML').length, 4);

  const biProjects = filterProjectsByCategory(PROJECTS, 'BI & Analytics');
  assert.deepEqual(
    biProjects.map((p) => p.slug),
    [
      'flight-reliability-bi',
      'executive-sales-bi',
      'product-sales-analysis',
      'excel-churn-dashboard',
    ]
  );

  for (const proj of biProjects) {
    assert.equal(proj.mediaType, 'gallery');
    assert.equal(hasProjectVideo(proj.demoVideoUrl), false);
    assert.equal(proj.kpis.length, 4);
    assert.equal(proj.insights?.length, 3);
  }

  assert.equal(getProjectBySlug('flight-reliability-bi')?.galleryImages?.length, 2);
  assert.equal(getProjectBySlug('executive-sales-bi')?.galleryImages?.length, 5);
  assert.equal(getProjectBySlug('product-sales-analysis')?.galleryImages?.length, 0);
  const excelChurn = getProjectBySlug('excel-churn-dashboard');
  assert.equal(excelChurn?.galleryImages?.length, 1);
  assert.equal(excelChurn?.galleryImages?.[0].url, '/assets/excel-churn-dashboard.png');
  assert.equal(
    excelChurn?.galleryImages?.[0].originalUrl,
    '/assets/aistudio/1_3_investigating_churn_4ee12ff7.pdf'
  );
});

test('all 8 projects wire exact Cloudflare R2 demo video URLs including dual toggle for llm-from-scratch', () => {
  const expected: Record<string, string> = {
    'estitio-ai': 'https://pub-aab6107b4cf74354be717b2f9a6725c4.r2.dev/estitio_live_demo_final.mp4',
    'recovera-copilot': 'https://pub-aab6107b4cf74354be717b2f9a6725c4.r2.dev/recovera_copilot_demo_edited.mp4',
    'vlm-ensemble-osr': 'https://pub-aab6107b4cf74354be717b2f9a6725c4.r2.dev/vlm_ensemble_osr_demo_simple%20(1).mp4',
    'llm-from-scratch': 'https://pub-aab6107b4cf74354be717b2f9a6725c4.r2.dev/llm_gpt2_studio_demo_narrated.mp4',
    'vector-ai': 'https://pub-aab6107b4cf74354be717b2f9a6725c4.r2.dev/vector_ai_demo_edited.mp4',
    'advanced-rag-pipeline': 'https://pub-aab6107b4cf74354be717b2f9a6725c4.r2.dev/advanced_rag_demo_editorial.mp4',
    'telecom-churn-assistant': 'https://pub-aab6107b4cf74354be717b2f9a6725c4.r2.dev/telecom_churn_demo_editorial.mp4',
    'ml-from-scratch': 'https://pub-aab6107b4cf74354be717b2f9a6725c4.r2.dev/ml_from_scratch_chalkboard_demo.mp4',
  };

  for (const [slug, url] of Object.entries(expected)) {
    const proj = getProjectBySlug(slug);
    assert.ok(proj, `Missing project ${slug}`);
    assert.equal(proj.demoVideoUrl, url);
  }

  const llm = getProjectBySlug('llm-from-scratch');
  assert.ok(llm?.demoVideos);
  assert.equal(llm.demoVideos.length, 2);
  assert.equal(llm.demoVideos[0].label, 'GPT-2 Neural Studio');
  assert.equal(
    llm.demoVideos[0].url,
    'https://pub-aab6107b4cf74354be717b2f9a6725c4.r2.dev/llm_gpt2_studio_demo_narrated.mp4'
  );
  assert.equal(llm.demoVideos[1].label, 'AI Spam Sentinel');
  assert.equal(
    llm.demoVideos[1].url,
    'https://pub-aab6107b4cf74354be717b2f9a6725c4.r2.dev/llm_spam_sentinel_demo_narrated.mp4'
  );
});

test('hasProjectVideo and toggleActiveVideoSlug enforce single-active playback and no-video guard', () => {
  assert.equal(hasProjectVideo('https://example.com/demo.mp4'), true);
  assert.equal(hasProjectVideo('   '), false);
  assert.equal(hasProjectVideo(undefined), false);
  assert.equal(hasProjectVideo(null), false);

  // Tap card 1 play -> plays card 1
  let active = toggleActiveVideoSlug(null, 'estitio-ai', true);
  assert.equal(active, 'estitio-ai');

  // Tap card 2 play -> switches exclusively to card 2 (only one plays at a time)
  active = toggleActiveVideoSlug(active, 'recovera-copilot', true);
  assert.equal(active, 'recovera-copilot');

  // Tap card 2 play again -> pauses card 2
  active = toggleActiveVideoSlug(active, 'recovera-copilot', true);
  assert.equal(active, null);

  // Project without video never activates
  active = toggleActiveVideoSlug(null, 'no-video-proj', false);
  assert.equal(active, null);
});

test('computeNavbarVisibility hides on downward scroll and shows on upward scroll or near top', () => {
  assert.equal(computeNavbarVisibility(20, 0, true), true);
  assert.equal(computeNavbarVisibility(220, 120, true), false);
  assert.equal(computeNavbarVisibility(224, 220, false), false);
  assert.equal(computeNavbarVisibility(180, 220, false), true);
  assert.equal(computeNavbarVisibility(10, 180, false), true);
});

test('video chapter helpers and Estitio detail metadata match requirements', () => {
  const estitio = getProjectBySlug('estitio-ai');
  assert.ok(estitio);
  assert.equal(
    estitio.roleDetails,
    'Data pipeline, ML valuation, database, AI advisor and web app.'
  );
  assert.ok(estitio.videoChapters);
  assert.deepEqual(
    estitio.videoChapters.map((c) => c.label),
    ['Explore', 'Analysis', 'Valuation', 'AI Assistant']
  );

  const valuationKpi = estitio.kpis.find((k) => k.label === 'ML Valuation');
  assert.ok(valuationKpi?.sublabel.includes('Example estimate'));
  assert.ok(valuationKpi?.sublabel.includes('4.7M–5.4M EGP'));

  assert.equal(getActiveChapterIndex(estitio.videoChapters, 0), 0);
  assert.equal(getActiveChapterIndex(estitio.videoChapters, 18), 1);
  assert.equal(getActiveChapterIndex(estitio.videoChapters, 36), 2);
  assert.equal(getActiveChapterIndex(estitio.videoChapters, 55), 3);
  assert.equal(formatChapterTime(0), '0:00');
  assert.equal(formatChapterTime(18), '0:18');
  assert.equal(formatChapterTime(69), '1:09');
});

test('computeHeroParallax starts closed/hidden and parts cliffs completely off-screen while rising headline', () => {
  const start = computeHeroParallax(0);
  assert.equal(start.cliffShiftPercent, 0);
  assert.equal(start.textOpacity, 0);
  assert.equal(start.valleyScale, start.explorerScale);

  const mid = computeHeroParallax(0.5);
  assert.ok(mid.cliffShiftPercent > 70);
  assert.ok(mid.textOpacity > 0.9);
  assert.ok(mid.textTranslateYPercent < start.textTranslateYPercent);
  assert.equal(mid.valleyScale, mid.explorerScale);

  const end = computeHeroParallax(1);
  assert.equal(end.cliffShiftPercent, 108);
  assert.equal(end.textTranslateYPercent, 0);
  assert.equal(end.textOpacity, 1);
  assert.equal(end.valleyScale, end.explorerScale);
});

test('nextHeroStage transitions cleanly in a single gesture', () => {
  assert.equal(nextHeroStage('closed', 'reveal'), 'revealed');
  assert.equal(nextHeroStage('revealed', 'reveal'), 'revealed');
  assert.equal(nextHeroStage('revealed', 'reset'), 'closed');
  assert.equal(nextHeroStage('closed', 'reset'), 'closed');
});

test('computeActiveHomeTab maps scroll positions to Home, About, Portfolio, and Contact', () => {
  const tops = { aboutTop: 900, portfolioTop: 2400, contactTop: 3600 };
  assert.equal(computeActiveHomeTab(0, 900, tops), 'home');
  assert.equal(computeActiveHomeTab(30, 900, tops), 'home');
  assert.equal(computeActiveHomeTab(400, 900, tops), 'home');
  assert.equal(computeActiveHomeTab(620, 900, tops), 'about');
  assert.equal(computeActiveHomeTab(1800, 900, tops), 'about');
  assert.equal(computeActiveHomeTab(2100, 900, tops), 'portfolio');
  assert.equal(computeActiveHomeTab(3300, 900, tops), 'contact');
});

test('X-Ray lens coordinates clamp within bounds and auto-scan stays inside frame', () => {
  assert.deepEqual(clampLensCoords(-20, 999, 400, 500), { x: 0, y: 500 });
  const pt = computeAutoScanPoint(1.2, 400, 480);
  assert.ok(pt.x >= 0 && pt.x <= 400);
  assert.ok(pt.y >= 0 && pt.y <= 480);
});

test('contact and guestbook validation rejects empty inputs and accepts valid data', () => {
  const badContact = validateContactInput({ name: '', email: 'invalid', message: 'hi' });
  assert.equal(badContact.valid, false);
  assert.ok(badContact.errors.name);
  assert.ok(badContact.errors.email);
  assert.ok(badContact.errors.message);

  const goodContact = validateContactInput({
    name: 'Tariq',
    email: 'tariq@example.com',
    message: 'Would love to collaborate on RAG systems.',
  });
  assert.equal(goodContact.valid, true);

  const badGb = validateGuestbookInput({ name: '  ', role: '', message: 'a' });
  assert.equal(badGb.valid, false);
  const goodGb = validateGuestbookInput({ name: 'Nour', role: 'AI Researcher', message: 'Awesome work!' });
  assert.equal(goodGb.valid, true);
});

test('guestbook entries persist and reload from storage cleanly', () => {
  const mem = new Map<string, string>();
  const mockStorage = {
    getItem: (k: string) => mem.get(k) ?? null,
    setItem: (k: string, v: string) => {
      mem.set(k, v);
    },
  };

  assert.equal(DEFAULT_GUESTBOOK_ENTRIES.length, 0);
  assert.equal(loadGuestbookEntries(mockStorage).length, 0);
  assert.equal(PROFILE.shortLocation, 'Banha, Qalyubia, Egypt');
  assert.equal(PROFILE.location, 'Banha, Qalyubia, Egypt');

  // Legacy fake seed entries cached in storage are stripped automatically
  persistGuestbookEntries(
    [{ id: 'seed-1', name: 'Fake', role: 'Seed', message: 'Old', createdAt: 'Oct 18, 2026' }],
    mockStorage
  );
  assert.equal(loadGuestbookEntries(mockStorage).length, 0);

  const entry = createGuestbookEntry(
    { name: 'Layla', role: 'Data Scientist', message: 'Great VLM OSR results!' },
    new Date('2026-11-01T12:00:00Z')
  );
  const updated = [entry, ...DEFAULT_GUESTBOOK_ENTRIES];
  persistGuestbookEntries(updated, mockStorage);

  const reloaded = loadGuestbookEntries(mockStorage);
  assert.equal(reloaded.length, 1);
  assert.equal(reloaded[0].name, 'Layla');
  assert.equal(reloaded[0].message, 'Great VLM OSR results!');
});

test('Web3Forms contact submission sends exact payload, enforces res.ok && data.success, and blocks bots', async () => {
  const payload = buildWeb3FormsPayload({
    accessKey: 'e26893a7-f669-4e8a-ba7e-2631f720bb24',
    name: '  Sara Ali  ',
    email: ' sara@example.com ',
    message: '  Interested in hiring you!  ',
    botcheck: false,
  });

  assert.deepEqual(payload, {
    access_key: 'e26893a7-f669-4e8a-ba7e-2631f720bb24',
    subject: 'New Portfolio Message from Sara Ali',
    from_name: 'Sara Ali',
    email: 'sara@example.com',
    replyto: 'sara@example.com',
    message: 'Interested in hiring you!',
    botcheck: false,
  });

  // Botcheck blocks without calling fetch
  let fetchCalled = false;
  const botRes = await submitContactToWeb3Forms(
    {
      accessKey: 'e26893a7-f669-4e8a-ba7e-2631f720bb24',
      name: 'Bot',
      email: 'bot@spam.test',
      message: 'Buy crypto now',
      botcheck: true,
    },
    (async () => {
      fetchCalled = true;
      return new Response(JSON.stringify({ success: true }), { status: 200 });
    }) as typeof fetch
  );
  assert.equal(fetchCalled, false);
  assert.equal(botRes.ok, false);
  assert.equal(botRes.blockedAsBot, true);

  // Success path: res.ok && data.success === true
  let capturedUrl = '';
  let capturedInit: RequestInit | undefined;
  const okRes = await submitContactToWeb3Forms(
    {
      accessKey: 'e26893a7-f669-4e8a-ba7e-2631f720bb24',
      name: 'Sara Ali',
      email: 'sara@example.com',
      message: 'Let us build an AI system together.',
    },
    (async (url: string | URL | Request, init?: RequestInit) => {
      capturedUrl = String(url);
      capturedInit = init;
      return new Response(JSON.stringify({ success: true }), { status: 200 });
    }) as typeof fetch
  );
  assert.equal(okRes.ok, true);
  assert.equal(capturedUrl, WEB3FORMS_ENDPOINT);
  assert.equal(capturedInit?.method, 'POST');
  assert.equal(JSON.parse(String(capturedInit?.body)).replyto, 'sara@example.com');

  // HTTP 200 with success: false must fail
  const rejectedRes = await submitContactToWeb3Forms(
    {
      accessKey: 'e26893a7-f669-4e8a-ba7e-2631f720bb24',
      name: 'Sara Ali',
      email: 'sara@example.com',
      message: 'Hello there!',
    },
    (async () =>
      new Response(JSON.stringify({ success: false, message: 'Invalid key' }), {
        status: 200,
      })) as typeof fetch
  );
  assert.equal(rejectedRes.ok, false);

  // Network error must fail cleanly
  const netErrRes = await submitContactToWeb3Forms(
    {
      accessKey: 'e26893a7-f669-4e8a-ba7e-2631f720bb24',
      name: 'Sara Ali',
      email: 'sara@example.com',
      message: 'Hello there!',
    },
    (async () => {
      throw new Error('offline');
    }) as typeof fetch
  );
  assert.equal(netErrRes.ok, false);
});

test('Cloudflare D1 guestbook client validates payloads, uses database 30ce9932-a64b-4ef4-acee-d5dcb286ae3a, and parameterizes SQL', async () => {
  assert.equal(DEFAULT_D1_DATABASE_ID, '30ce9932-a64b-4ef4-acee-d5dcb286ae3a');

  assert.equal(resolveD1Config({}), null);
  const cfg = resolveD1Config({
    CLOUDFLARE_ACCOUNT_ID: 'abcdef1234567890abcdef1234567890',
    CLOUDFLARE_API_TOKEN: 'cf-test-token',
  });
  assert.ok(cfg);
  assert.equal(cfg.databaseId, '30ce9932-a64b-4ef4-acee-d5dcb286ae3a');
  assert.equal(
    buildD1QueryUrl(cfg),
    'https://api.cloudflare.com/client/v4/accounts/abcdef1234567890abcdef1234567890/d1/database/30ce9932-a64b-4ef4-acee-d5dcb286ae3a/query'
  );

  // Rejects botcheck and invalid inputs
  const botCheck = validateGuestbookPayload({
    name: 'Bot',
    message: 'Spam message',
    botcheck: true,
  });
  assert.equal(botCheck.ok, false);
  assert.equal(!botCheck.ok && botCheck.blockedAsBot, true);

  const shortMsg = validateGuestbookPayload({ name: 'Ali', message: 'hi' });
  assert.equal(shortMsg.ok, false);

  const valid = validateGuestbookPayload({
    name: '  Mona  ',
    role: '',
    message: '  Great portfolio work!  ',
  });
  assert.equal(valid.ok, true);
  if (valid.ok) {
    assert.equal(valid.name, 'Mona');
    assert.equal(valid.role, 'Visitor');
    assert.equal(valid.message, 'Great portfolio work!');
  }

  // Parameterized SQL calls for insert + fetch
  resetTableReadyForTests();
  const calls: Array<{ url: string; sql: string; params: unknown[] }> = [];
  const fakeFetch = (async (url: string | URL | Request, init?: RequestInit) => {
    const parsed = JSON.parse(String(init?.body)) as { sql: string; params: unknown[] };
    calls.push({ url: String(url), sql: parsed.sql, params: parsed.params });
    if (parsed.sql.includes('SELECT')) {
      return new Response(
        JSON.stringify({
          success: true,
          result: [
            {
              success: true,
              results: [
                {
                  id: 'gb-1',
                  name: 'Mona',
                  role: 'AI Lead',
                  message: 'Awesome BI & AI portfolio!',
                  created_at: 'Dec 22, 2026',
                },
              ],
            },
          ],
        }),
        { status: 200 }
      );
    }
    return new Response(
      JSON.stringify({ success: true, result: [{ success: true, results: [] }] }),
      { status: 200 }
    );
  }) as typeof fetch;

  const inserted = await insertGuestbookIntoD1(
    cfg,
    { name: 'Mona', role: 'AI Lead', message: 'Awesome BI & AI portfolio!' },
    new Date('2026-12-22T12:00:00Z'),
    fakeFetch
  );
  assert.equal(inserted.name, 'Mona');
  assert.equal(inserted.role, 'AI Lead');

  const insertCall = calls.find((c) => c.sql.includes('INSERT INTO guestbook_entries'));
  assert.ok(insertCall);
  assert.equal(insertCall.params[1], 'Mona');
  assert.equal(insertCall.params[2], 'AI Lead');
  assert.equal(insertCall.params[3], 'Awesome BI & AI portfolio!');

  const fetched = await fetchGuestbookFromD1(cfg, fakeFetch);
  assert.equal(fetched.length, 1);
  assert.equal(fetched[0].createdAt, 'Dec 22, 2026');
});
