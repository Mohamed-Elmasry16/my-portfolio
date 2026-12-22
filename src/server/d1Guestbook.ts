export const DEFAULT_D1_DATABASE_ID = '30ce9932-a64b-4ef4-acee-d5dcb286ae3a';

export interface D1GuestbookEntry {
  id: string;
  name: string;
  role: string;
  message: string;
  createdAt: string;
}

export interface D1Config {
  accountId: string;
  apiToken: string;
  databaseId: string;
}

const SAFE_ID_REGEX = /^[a-f0-9-]{8,64}$/i;

export function resolveD1Config(env: Record<string, string | undefined>): D1Config | null {
  const accountId = (env.CLOUDFLARE_ACCOUNT_ID ?? '').trim();
  const apiToken = (env.CLOUDFLARE_API_TOKEN ?? '').trim();
  const databaseId = (env.CLOUDFLARE_D1_DATABASE_ID ?? DEFAULT_D1_DATABASE_ID).trim();

  if (!accountId || !apiToken) return null;
  if (!SAFE_ID_REGEX.test(accountId) || !SAFE_ID_REGEX.test(databaseId)) {
    return null;
  }

  return { accountId, apiToken, databaseId };
}

export interface ValidatedGuestbookPayload {
  ok: true;
  name: string;
  role: string;
  message: string;
}

export interface InvalidGuestbookPayload {
  ok: false;
  blockedAsBot?: boolean;
  error: string;
}

export function validateGuestbookPayload(
  raw: unknown
): ValidatedGuestbookPayload | InvalidGuestbookPayload {
  if (!raw || typeof raw !== 'object') {
    return { ok: false, error: 'Invalid request body.' };
  }

  const body = raw as Record<string, unknown>;
  if (body.botcheck === true || body.botcheck === 'true' || body.botcheck === '1') {
    return { ok: false, blockedAsBot: true, error: 'Spam check triggered.' };
  }

  if (typeof body.name !== 'string' || typeof body.message !== 'string') {
    return { ok: false, error: 'Name and message must be text.' };
  }

  const name = body.name.trim();
  const role = typeof body.role === 'string' ? body.role.trim() : '';
  const message = body.message.trim();

  if (name.length < 1 || name.length > 80) {
    return { ok: false, error: 'Name must be between 1 and 80 characters.' };
  }
  if (role.length > 80) {
    return { ok: false, error: 'Role must be 80 characters or fewer.' };
  }
  if (message.length < 3 || message.length > 1000) {
    return { ok: false, error: 'Feedback message must be between 3 and 1000 characters.' };
  }

  return {
    ok: true,
    name,
    role: role || 'Visitor',
    message,
  };
}

interface CloudflareD1StatementResult<T> {
  success: boolean;
  results?: T[];
}

interface CloudflareD1ApiResponse<T> {
  success: boolean;
  errors?: Array<{ message?: string }>;
  result?: CloudflareD1StatementResult<T>[];
}

export function buildD1QueryUrl(config: D1Config): string {
  return `https://api.cloudflare.com/client/v4/accounts/${encodeURIComponent(
    config.accountId
  )}/d1/database/${encodeURIComponent(config.databaseId)}/query`;
}

export class D1QueryError extends Error {
  readonly category: 'network' | 'http' | 'parse' | 'query';
  readonly httpStatus?: number;

  constructor(
    message: string,
    category: 'network' | 'http' | 'parse' | 'query',
    httpStatus?: number
  ) {
    super(message);
    this.name = 'D1QueryError';
    this.category = category;
    this.httpStatus = httpStatus;
  }
}

export async function runD1Query<T = Record<string, unknown>>(
  config: D1Config,
  sql: string,
  params: (string | number)[] = [],
  fetchFn: typeof fetch = fetch
): Promise<T[]> {
  const url = buildD1QueryUrl(config);
  const bodyPayload = params.length > 0 ? { sql, params } : { sql };

  let res: Response;
  try {
    res = await fetchFn(url, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${config.apiToken}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(bodyPayload),
    });
  } catch (err) {
    const code =
      err && typeof err === 'object' && 'cause' in err && err.cause && typeof err.cause === 'object' && 'code' in err.cause
        ? String((err.cause as { code?: unknown }).code)
        : err instanceof Error
          ? err.message
          : 'Network error';
    throw new D1QueryError(`Cloudflare D1 network error (${code})`, 'network');
  }

  let data: CloudflareD1ApiResponse<T>;
  try {
    data = (await res.json()) as CloudflareD1ApiResponse<T>;
  } catch {
    throw new D1QueryError(`Cloudflare D1 returned non-JSON (HTTP ${res.status})`, 'parse', res.status);
  }

  if (!res.ok || !data?.success) {
    const errMsg = data?.errors?.[0]?.message || `Cloudflare D1 error (HTTP ${res.status})`;
    throw new D1QueryError(errMsg, 'http', res.status);
  }

  const first = data.result?.[0];
  if (first && first.success === false) {
    throw new D1QueryError('Cloudflare D1 query execution failed.', 'query', res.status);
  }

  return first?.results ?? [];
}

export const CREATE_GUESTBOOK_TABLE_SQL = `
  CREATE TABLE IF NOT EXISTS guestbook_entries (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    role TEXT NOT NULL,
    message TEXT NOT NULL,
    created_at TEXT NOT NULL,
    created_ts INTEGER NOT NULL
  )
`;

export const SELECT_GUESTBOOK_SQL = `
  SELECT id, name, role, message, created_at
  FROM guestbook_entries
  ORDER BY created_ts DESC
  LIMIT 100
`;

export const INSERT_GUESTBOOK_SQL = `
  INSERT INTO guestbook_entries (id, name, role, message, created_at, created_ts)
  VALUES (?, ?, ?, ?, ?, ?)
`;

let tableReady = false;

export function resetTableReadyForTests(): void {
  tableReady = false;
}

export async function ensureGuestbookTable(
  config: D1Config,
  fetchFn: typeof fetch = fetch
): Promise<void> {
  if (tableReady) return;
  await runD1Query(config, CREATE_GUESTBOOK_TABLE_SQL, [], fetchFn);
  tableReady = true;
}

interface RawD1Row {
  id: string;
  name: string;
  role: string;
  message: string;
  created_at: string;
}

export async function fetchGuestbookFromD1(
  config: D1Config,
  fetchFn: typeof fetch = fetch
): Promise<D1GuestbookEntry[]> {
  let rows: RawD1Row[];
  try {
    rows = await runD1Query<RawD1Row>(config, SELECT_GUESTBOOK_SQL, [], fetchFn);
    tableReady = true;
  } catch (err) {
    const msg = err instanceof Error ? err.message : '';
    if (/no such table/i.test(msg)) {
      await ensureGuestbookTable(config, fetchFn);
      rows = await runD1Query<RawD1Row>(config, SELECT_GUESTBOOK_SQL, [], fetchFn);
    } else {
      throw err;
    }
  }
  return rows.map((row) => ({
    id: String(row.id),
    name: String(row.name),
    role: String(row.role || 'Visitor'),
    message: String(row.message),
    createdAt: String(row.created_at),
  }));
}

export async function insertGuestbookIntoD1(
  config: D1Config,
  input: { name: string; role: string; message: string },
  now = new Date(),
  fetchFn: typeof fetch = fetch
): Promise<D1GuestbookEntry> {
  await ensureGuestbookTable(config, fetchFn);
  const createdTs = now.getTime();
  const id = `gb-${createdTs}-${Math.random().toString(36).slice(2, 8)}`;
  const createdAt = now.toLocaleDateString('en-US', {
    month: 'short',
    day: '2-digit',
    year: 'numeric',
  });

  await runD1Query(
    config,
    INSERT_GUESTBOOK_SQL,
    [id, input.name, input.role, input.message, createdAt, createdTs],
    fetchFn
  );

  return {
    id,
    name: input.name,
    role: input.role,
    message: input.message,
    createdAt,
  };
}
