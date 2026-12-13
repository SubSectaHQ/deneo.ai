/**
 * Minimal Supabase REST client.
 *
 * Deliberately not @supabase/supabase-js: this site only needs anonymous reads
 * of `projects` and anonymous inserts into `inquiries` / `analytics_events`.
 * A ~50-line fetch wrapper keeps that off the bundle entirely.
 *
 * Every call is safe to make when the env vars are absent — `isConfigured` is
 * false and callers fall back to local seed content rather than throwing.
 */

const URL_BASE = import.meta.env.VITE_SUPABASE_URL;
const ANON_KEY = import.meta.env.VITE_SUPABASE_ANON_KEY;

export const isConfigured = Boolean(URL_BASE && ANON_KEY);

const restUrl = (path) => `${String(URL_BASE).replace(/\/$/, '')}/rest/v1/${path}`;

const headers = (extra = {}) => ({
  apikey: ANON_KEY,
  Authorization: `Bearer ${ANON_KEY}`,
  'Content-Type': 'application/json',
  ...extra,
});

/**
 * How long a read may take before we give up and serve local content instead.
 *
 * This is not a nicety. Every read has a seed-data fallback, but a fallback that
 * only runs on rejection is useless against the failure that actually strands a
 * page: a request that neither succeeds nor fails. Without this, an unreachable
 * or slow backend leaves a page sitting on its loading skeleton indefinitely —
 * which is a worse outcome than having no backend at all.
 */
const READ_TIMEOUT_MS = 4000;

/**
 * Combine the caller's abort signal with a timeout.
 * AbortSignal.any is not in every browser we care about yet, so this is done by
 * hand rather than assumed.
 */
function withTimeout(signal, ms) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(new Error('supabase-timeout')), ms);
  const onAbort = () => controller.abort(signal.reason);
  if (signal) {
    if (signal.aborted) controller.abort(signal.reason);
    else signal.addEventListener('abort', onAbort, { once: true });
  }
  const cleanup = () => {
    clearTimeout(timer);
    signal?.removeEventListener('abort', onAbort);
  };
  return { signal: controller.signal, cleanup };
}

/** GET a table. `query` is a PostgREST query string, e.g. `select=*&order=sort_order`. */
export async function select(table, query = 'select=*', { signal = undefined } = {}) {
  if (!isConfigured) throw new Error('supabase-not-configured');
  const timed = withTimeout(signal, READ_TIMEOUT_MS);
  try {
    const res = await fetch(restUrl(`${table}?${query}`), { headers: headers(), signal: timed.signal });
    if (!res.ok) throw new Error(`supabase select ${table} failed: ${res.status}`);
    return await res.json();
  } finally {
    timed.cleanup();
  }
}

/** POST rows into a table. Returns the inserted rows unless `returning: 'minimal'`. */
export async function insert(table, rows, { returning = 'representation' } = {}) {
  if (!isConfigured) throw new Error('supabase-not-configured');
  const res = await fetch(restUrl(table), {
    method: 'POST',
    headers: headers({ Prefer: `return=${returning}` }),
    body: JSON.stringify(rows),
  });
  if (!res.ok) {
    let detail = '';
    try {
      detail = (await res.json())?.message ?? '';
    } catch {
      /* response had no JSON body */
    }
    const err = new Error(`supabase insert ${table} failed: ${res.status} ${detail}`);
    throw Object.assign(err, { status: res.status });
  }
  return returning === 'minimal' ? null : res.json();
}

/**
 * Fire-and-forget insert for telemetry. Uses `keepalive` so the request
 * survives a navigation, and never rejects.
 */
export function beacon(table, row) {
  if (!isConfigured) return;
  try {
    fetch(restUrl(table), {
      method: 'POST',
      headers: headers({ Prefer: 'return=minimal' }),
      body: JSON.stringify(row),
      keepalive: true,
    }).catch(() => {});
  } catch {
    /* never let telemetry break a page */
  }
}
