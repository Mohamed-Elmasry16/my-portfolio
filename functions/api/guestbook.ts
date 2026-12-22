import {
  CREATE_GUESTBOOK_TABLE_SQL,
  INSERT_GUESTBOOK_SQL,
  SELECT_GUESTBOOK_SQL,
  validateGuestbookPayload,
} from '../../src/server/d1Guestbook';

interface D1PreparedStatementLike {
  bind(...values: (string | number)[]): D1PreparedStatementLike;
  all<T = Record<string, unknown>>(): Promise<{ results?: T[] }>;
  run(): Promise<unknown>;
}

interface D1DatabaseLike {
  prepare(sql: string): D1PreparedStatementLike;
}

interface PagesFunctionContext {
  request: Request;
  env: {
    DB?: D1DatabaseLike;
  };
}

interface RawRow {
  id: string;
  name: string;
  role: string;
  message: string;
  created_at: string;
}

const JSON_HEADERS = {
  'Content-Type': 'application/json',
  'Cache-Control': 'no-store',
};

export const onRequestGet = async (context: PagesFunctionContext): Promise<Response> => {
  const db = context.env.DB;
  if (!db) {
    return new Response(JSON.stringify({ source: 'unconfigured', entries: [] }), {
      status: 200,
      headers: JSON_HEADERS,
    });
  }

  try {
    await db.prepare(CREATE_GUESTBOOK_TABLE_SQL).run();
    const { results = [] } = await db.prepare(SELECT_GUESTBOOK_SQL).all<RawRow>();
    const entries = results.map((row) => ({
      id: String(row.id),
      name: String(row.name),
      role: String(row.role || 'Visitor'),
      message: String(row.message),
      createdAt: String(row.created_at),
    }));

    return new Response(
      JSON.stringify({ source: 'cloudflare-d1', entries }),
      { status: 200, headers: JSON_HEADERS }
    );
  } catch {
    return new Response(
      JSON.stringify({ source: 'error', error: 'Unable to load guestbook entries.' }),
      { status: 502, headers: JSON_HEADERS }
    );
  }
};

export const onRequestPost = async (context: PagesFunctionContext): Promise<Response> => {
  const db = context.env.DB;
  if (!db) {
    return new Response(
      JSON.stringify({ ok: false, unconfigured: true, error: 'D1 binding is not configured.' }),
      { status: 200, headers: JSON_HEADERS }
    );
  }

  let body: unknown;
  try {
    body = await context.request.json();
  } catch {
    return new Response(JSON.stringify({ ok: false, error: 'Invalid JSON payload.' }), {
      status: 400,
      headers: JSON_HEADERS,
    });
  }

  const validated = validateGuestbookPayload(body);
  if (!validated.ok) {
    if (validated.blockedAsBot) {
      return new Response(JSON.stringify({ ok: false, blockedAsBot: true }), {
        status: 200,
        headers: JSON_HEADERS,
      });
    }
    return new Response(JSON.stringify({ ok: false, error: validated.error }), {
      status: 400,
      headers: JSON_HEADERS,
    });
  }

  try {
    await db.prepare(CREATE_GUESTBOOK_TABLE_SQL).run();
    const now = new Date();
    const createdTs = now.getTime();
    const id = `gb-${createdTs}-${Math.random().toString(36).slice(2, 8)}`;
    const createdAt = now.toLocaleDateString('en-US', {
      month: 'short',
      day: '2-digit',
      year: 'numeric',
    });

    await db
      .prepare(INSERT_GUESTBOOK_SQL)
      .bind(id, validated.name, validated.role, validated.message, createdAt, createdTs)
      .run();

    return new Response(
      JSON.stringify({
        ok: true,
        source: 'cloudflare-d1',
        entry: {
          id,
          name: validated.name,
          role: validated.role,
          message: validated.message,
          createdAt,
        },
      }),
      { status: 201, headers: JSON_HEADERS }
    );
  } catch {
    return new Response(
      JSON.stringify({ ok: false, error: 'Unable to save feedback to Cloudflare D1.' }),
      { status: 502, headers: JSON_HEADERS }
    );
  }
};
