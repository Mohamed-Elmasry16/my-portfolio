import { PROJECTS, type ProjectCategory, type ProjectItem } from '../data/portfolioData';

export type PortfolioTab = 'projects' | 'certificates' | 'tools';
export type ProjectCategoryFilter = 'All' | ProjectCategory;

export function filterProjectsByCategory(
  projects: readonly ProjectItem[],
  category: ProjectCategoryFilter
): ProjectItem[] {
  if (category === 'All') return [...projects];
  return projects.filter((p) => p.category === category);
}

export type AppRoute =
  | { page: 'home'; section?: string }
  | { page: 'portfolio'; tab: PortfolioTab }
  | { page: 'project'; slug: string };

export interface GuestbookEntry {
  id: string;
  name: string;
  role: string;
  message: string;
  createdAt: string;
}

export interface ValidationResult {
  valid: boolean;
  errors: Record<string, string>;
}

export const GUESTBOOK_STORAGE_KEY = 'mw_portfolio_guestbook_v1';

export const DEFAULT_GUESTBOOK_ENTRIES: GuestbookEntry[] = [
  {
    id: 'seed-1',
    name: 'Omar Hassan',
    role: 'Senior ML Engineer · Cairo',
    message:
      'The training-free CMC-rw+ VLM ensemble results on DINOv3 are seriously impressive—clean engineering and zero free parameters.',
    createdAt: 'Oct 18, 2026',
  },
  {
    id: 'seed-2',
    name: 'Salma El-Sayed',
    role: 'BI & Analytics Lead',
    message:
      'Tried Recovera Copilot with Arabic queries—the deterministic sqlglot AST validator gives real peace of mind for warehouse safety.',
    createdAt: 'Oct 12, 2026',
  },
  {
    id: 'seed-3',
    name: 'Karim Mansour',
    role: 'PropTech Product Manager',
    message:
      'Estitio Real Estate AI brings much-needed pricing transparency across Greater Cairo and New Cairo. Love the X-Ray portfolio reveal too!',
    createdAt: 'Oct 04, 2026',
  },
];

export function parseRoute(pathname: string, search = '', hash = ''): AppRoute {
  const cleanPath = pathname.replace(/\/+$/, '') || '/';

  if (cleanPath === '/portfolio') {
    const params = new URLSearchParams(search);
    const tabParam = params.get('tab');
    const tab: PortfolioTab =
      tabParam === 'certificates' || tabParam === 'tools' ? tabParam : 'projects';
    return { page: 'portfolio', tab };
  }

  if (cleanPath.startsWith('/project/')) {
    const slug = decodeURIComponent(cleanPath.slice('/project/'.length));
    return { page: 'project', slug };
  }

  const section = hash ? hash.replace(/^#/, '') : undefined;
  return { page: 'home', section };
}

export function buildRouteUrl(route: AppRoute): string {
  if (route.page === 'portfolio') {
    return route.tab === 'projects' ? '/portfolio' : `/portfolio?tab=${route.tab}`;
  }
  if (route.page === 'project') {
    return `/project/${encodeURIComponent(route.slug)}`;
  }
  return route.section ? `/#${route.section}` : '/';
}

export function getProjectBySlug(slug: string): ProjectItem | undefined {
  return PROJECTS.find((p) => p.slug === slug);
}

export function getNextProject(currentSlug: string): ProjectItem {
  const idx = PROJECTS.findIndex((p) => p.slug === currentSlug);
  if (idx === -1) return PROJECTS[0];
  return PROJECTS[(idx + 1) % PROJECTS.length];
}

export function hasProjectVideo(url?: string | null): boolean {
  return typeof url === 'string' && url.trim().length > 0;
}

export function toggleActiveVideoSlug(
  currentSlug: string | null,
  targetSlug: string,
  videoAvailable: boolean
): string | null {
  if (!videoAvailable) return currentSlug === targetSlug ? null : currentSlug;
  return currentSlug === targetSlug ? null : targetSlug;
}

/**
 * Pure scroll-direction visibility rule for the floating navbar:
 * stays visible near the top of the page, hides on downward scroll,
 * and reappears immediately when scrolling upward.
 */
export function computeNavbarVisibility(
  currentScrollY: number,
  previousScrollY: number,
  currentlyVisible: boolean,
  thresholdPx = 8
): boolean {
  if (currentScrollY <= 48) return true;
  const delta = currentScrollY - previousScrollY;
  if (delta >= thresholdPx) return false;
  if (delta <= -thresholdPx) return true;
  return currentlyVisible;
}

export function getActiveChapterIndex(
  chapters: readonly { timeSeconds: number }[],
  currentTimeSec: number
): number {
  if (chapters.length === 0) return -1;
  let activeIdx = 0;
  for (let i = 0; i < chapters.length; i += 1) {
    if (currentTimeSec + 0.25 >= chapters[i].timeSeconds) {
      activeIdx = i;
    }
  }
  return activeIdx;
}

export function formatChapterTime(seconds: number): string {
  const safe = Math.max(0, Math.floor(seconds));
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${mins}:${String(secs).padStart(2, '0')}`;
}

export interface HeroParallaxState {
  cliffShiftPercent: number;
  textTranslateYPercent: number;
  textOpacity: number;
  valleyScale: number;
  explorerScale: number;
}

/**
 * Pure parallax curve for the cinematic Hero opening (progress in [0, 1]).
 * At progress = 0: cliffs closed (0%), text hidden low behind explorer (opacity 0).
 * As progress rises toward 0.65: cliffs part outward left/right, title rises cleanly behind explorer.
 */
export type HeroStage = 'closed' | 'revealed';

export function nextHeroStage(
  current: HeroStage,
  action: 'reveal' | 'reset'
): HeroStage {
  if (action === 'reveal') return 'revealed';
  if (action === 'reset') return 'closed';
  return current;
}

export type HomeNavSection = 'home' | 'about' | 'portfolio' | 'contact';

export function computeActiveHomeTab(
  scrollY: number,
  viewportHeight: number,
  tops: { aboutTop: number; portfolioTop: number; contactTop: number }
): HomeNavSection {
  if (scrollY < 40) return 'home';
  const probeY = scrollY + viewportHeight * 0.38;
  if (probeY >= tops.contactTop) return 'contact';
  if (probeY >= tops.portfolioTop) return 'portfolio';
  if (probeY >= tops.aboutTop) return 'about';
  return 'home';
}

export function computeHeroParallax(rawProgress: number): HeroParallaxState {
  const p = Math.max(0, Math.min(1, rawProgress));
  // Smooth cinematic ease-out matching reference video cliff-parting (0% -> 108% fully off-screen)
  const cliffEased = 1 - Math.pow(1 - Math.min(1, p / 0.88), 3);
  const cliffShiftPercent = Number((cliffEased * 108).toFixed(2));

  // Text rises from +42vh (submerged below valley mist behind explorer) to 0vh (cleanly above explorer head & drone)
  const textPhase = Math.max(0, Math.min(1, (p - 0.04) / 0.86));
  const textEased = 1 - Math.pow(1 - textPhase, 3);
  const textTranslateYPercent = Number((42 - textEased * 42).toFixed(2));

  // Quick fade-in inside the mist zone; viewport mist mask progressively reveals line 1 then line 2
  const textOpacity =
    p < 0.02 ? 0 : Number(Math.min(1, (p - 0.02) / 0.18).toFixed(3));

  // Lock valley & explorer foreground to the exact same subtle push-in scale so explorer & drone never ghost/double
  const sceneScale = Number((1 + p * 0.04).toFixed(4));

  return {
    cliffShiftPercent,
    textTranslateYPercent,
    textOpacity,
    valleyScale: sceneScale,
    explorerScale: sceneScale,
  };
}

export function clampLensCoords(
  x: number,
  y: number,
  width: number,
  height: number
): { x: number; y: number } {
  return {
    x: Math.max(0, Math.min(width, Math.round(x))),
    y: Math.max(0, Math.min(height, Math.round(y))),
  };
}

export function computeAutoScanPoint(
  tSeconds: number,
  width: number,
  height: number
): { x: number; y: number } {
  // Smooth figure-8 Lissajous sweep across Mohamed's face, collar, tie, and shoulders
  const cx = width * 0.5 + Math.sin(tSeconds * 0.78) * (width * 0.16);
  const cy = height * 0.59 + Math.sin(tSeconds * 1.56) * (height * 0.14);
  return clampLensCoords(cx, cy, width, height);
}

export function validateContactInput(input: {
  name: string;
  email: string;
  message: string;
}): ValidationResult {
  const errors: Record<string, string> = {};
  if (!input.name.trim()) {
    errors.name = 'Please enter your name.';
  }
  const emailTrimmed = input.email.trim();
  if (!emailTrimmed) {
    errors.email = 'Please enter your email address.';
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailTrimmed)) {
    errors.email = 'Please enter a valid email address.';
  }
  if (input.message.trim().length < 5) {
    errors.message = 'Please write a short message (at least 5 characters).';
  }
  return { valid: Object.keys(errors).length === 0, errors };
}

export const WEB3FORMS_ENDPOINT = 'https://api.web3forms.com/submit';

export interface Web3FormsPayload {
  access_key: string;
  subject: string;
  from_name: string;
  email: string;
  replyto: string;
  message: string;
  botcheck?: boolean;
}

export function buildWeb3FormsPayload(input: {
  accessKey: string;
  name: string;
  email: string;
  message: string;
  botcheck?: boolean;
}): Web3FormsPayload {
  const cleanName = input.name.trim();
  const cleanEmail = input.email.trim();
  const cleanMessage = input.message.trim();
  return {
    access_key: input.accessKey,
    subject: `New Portfolio Message from ${cleanName}`,
    from_name: cleanName,
    email: cleanEmail,
    replyto: cleanEmail,
    message: cleanMessage,
    botcheck: Boolean(input.botcheck),
  };
}

export interface ContactSubmitResult {
  ok: boolean;
  blockedAsBot?: boolean;
  error?: string;
}

export async function submitContactToWeb3Forms(
  input: {
    accessKey: string;
    name: string;
    email: string;
    message: string;
    botcheck?: boolean;
  },
  fetchFn: typeof fetch = fetch
): Promise<ContactSubmitResult> {
  if (input.botcheck) {
    return { ok: false, blockedAsBot: true, error: 'Spam check triggered.' };
  }

  const payload = buildWeb3FormsPayload(input);
  try {
    const res = await fetchFn(WEB3FORMS_ENDPOINT, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify(payload),
    });

    let data: { success?: boolean; message?: string } | null = null;
    try {
      data = (await res.json()) as { success?: boolean; message?: string };
    } catch {
      data = null;
    }

    if (res.ok && data?.success === true) {
      return { ok: true };
    }

    return {
      ok: false,
      error: data?.message || 'Unable to send your message right now.',
    };
  } catch {
    return {
      ok: false,
      error: 'Network error while sending your message.',
    };
  }
}

export function validateGuestbookInput(input: {
  name: string;
  role: string;
  message: string;
}): ValidationResult {
  const errors: Record<string, string> = {};
  if (!input.name.trim()) {
    errors.name = 'Please enter your name.';
  }
  if (input.message.trim().length < 3) {
    errors.message = 'Please enter a message (at least 3 characters).';
  }
  return { valid: Object.keys(errors).length === 0, errors };
}

export function createGuestbookEntry(
  input: { name: string; role: string; message: string },
  now = new Date()
): GuestbookEntry {
  const formattedDate = now.toLocaleDateString('en-US', {
    month: 'short',
    day: '2-digit',
    year: 'numeric',
  });
  return {
    id: `gb-${now.getTime()}-${Math.random().toString(36).slice(2, 7)}`,
    name: input.name.trim(),
    role: input.role.trim() || 'Visitor',
    message: input.message.trim(),
    createdAt: formattedDate,
  };
}

export function loadGuestbookEntries(storage?: Pick<Storage, 'getItem'>): GuestbookEntry[] {
  if (!storage) return DEFAULT_GUESTBOOK_ENTRIES;
  try {
    const raw = storage.getItem(GUESTBOOK_STORAGE_KEY);
    if (!raw) return DEFAULT_GUESTBOOK_ENTRIES;
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed) || parsed.length === 0) {
      return DEFAULT_GUESTBOOK_ENTRIES;
    }
    return parsed.filter(
      (item): item is GuestbookEntry =>
        typeof item === 'object' &&
        item !== null &&
        typeof item.id === 'string' &&
        typeof item.name === 'string' &&
        typeof item.message === 'string'
    );
  } catch {
    return DEFAULT_GUESTBOOK_ENTRIES;
  }
}

export function persistGuestbookEntries(
  entries: GuestbookEntry[],
  storage?: Pick<Storage, 'setItem'>
): void {
  if (!storage) return;
  try {
    storage.setItem(GUESTBOOK_STORAGE_KEY, JSON.stringify(entries));
  } catch {
    // Ignore storage quota errors safely
  }
}
