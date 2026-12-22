import 'dotenv/config';
import express from 'express';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  D1QueryError,
  DEFAULT_D1_DATABASE_ID,
  fetchGuestbookFromD1,
  insertGuestbookIntoD1,
  resolveD1Config,
  validateGuestbookPayload,
} from './src/server/d1Guestbook.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT || 3000);
const isProduction = process.env.NODE_ENV === 'production';

// Lightweight per-IP rate limiter for guestbook submissions (10 posts / 10 min)
const RATE_WINDOW_MS = 10 * 60 * 1000;
const RATE_MAX_REQUESTS = 10;
const submissionBuckets = new Map<string, number[]>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const timestamps = (submissionBuckets.get(ip) ?? []).filter((ts) => now - ts < RATE_WINDOW_MS);
  if (timestamps.length >= RATE_MAX_REQUESTS) {
    submissionBuckets.set(ip, timestamps);
    return true;
  }
  timestamps.push(now);
  submissionBuckets.set(ip, timestamps);
  return false;
}

async function createServer() {
  const app = express();
  app.set('trust proxy', 1);
  app.use(express.json({ limit: '16kb' }));

  // GET /api/guestbook — Reads persisted feedback entries from Cloudflare D1
  app.get('/api/guestbook', async (_req, res) => {
    const config = resolveD1Config(process.env);
    if (!config) {
      res.status(200).json({
        source: 'unconfigured',
        databaseId: process.env.CLOUDFLARE_D1_DATABASE_ID || DEFAULT_D1_DATABASE_ID,
        entries: [],
      });
      return;
    }

    try {
      const entries = await fetchGuestbookFromD1(config);
      res.status(200).json({
        source: 'cloudflare-d1',
        databaseId: config.databaseId,
        entries,
      });
    } catch (err) {
      const category = err instanceof D1QueryError ? err.category : 'unknown';
      const upstreamStatus = err instanceof D1QueryError ? err.httpStatus : undefined;
      console.error('[guestbook] D1 read failed:', category, upstreamStatus ?? '');
      res.status(200).json({
        source: 'unavailable',
        databaseId: config.databaseId,
        entries: [],
      });
    }
  });

  // POST /api/guestbook — Validates and inserts a new feedback entry into Cloudflare D1
  app.post('/api/guestbook', async (req, res) => {
    const validated = validateGuestbookPayload(req.body);
    if (!validated.ok) {
      if (validated.blockedAsBot) {
        res.status(200).json({ ok: false, blockedAsBot: true });
        return;
      }
      res.status(400).json({ ok: false, error: validated.error });
      return;
    }

    const clientIp = req.ip || 'unknown';
    if (isRateLimited(clientIp)) {
      res.status(429).json({
        ok: false,
        error: 'Too many submissions. Please try again in a few minutes.',
      });
      return;
    }

    const config = resolveD1Config(process.env);
    if (!config) {
      res.status(200).json({
        ok: false,
        unconfigured: true,
        error: 'Cloudflare D1 credentials are not configured on this server.',
      });
      return;
    }

    try {
      const entry = await insertGuestbookIntoD1(config, {
        name: validated.name,
        role: validated.role,
        message: validated.message,
      });
      res.status(201).json({
        ok: true,
        source: 'cloudflare-d1',
        entry,
      });
    } catch (err) {
      const category = err instanceof D1QueryError ? err.category : 'unknown';
      const upstreamStatus = err instanceof D1QueryError ? err.httpStatus : undefined;
      console.error('[guestbook] D1 write failed:', category, upstreamStatus ?? '');
      res.status(502).json({
        ok: false,
        error: 'Unable to save feedback to Cloudflare D1 right now.',
      });
    }
  });

  if (!isProduction) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.resolve(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server listening on http://0.0.0.0:${PORT}`);
  });
}

createServer();
