import {siteOrigin} from './site-domain.js';
export const sources = new Set(['home', 'fishing', 'homeowner', 'community', 'guides']);
const statuses = {
  joined: 'Thanks. Your signup request was received. If you previously unsubscribed, contact Brad to rejoin.',
  left: 'Your unsubscribe request has been processed.',
  invalid: 'Check your email address and try again.',
  busy: 'Too many requests. Please try again later.',
  unavailable: 'Signup is temporarily unavailable. Please try again later.',
  invalidLink: 'Please use the unsubscribe link in your newsletter.'
};
export const noStore = {
  'Cache-Control': 'private, no-store',
  'X-Robots-Tag': 'noindex, nofollow',
  'Referrer-Policy': 'no-referrer'
};
function result(request, key, status = 200) {
  const message =
    key === 'joined' && new URL(request.url).origin !== siteOrigin
      ? 'Preview signup received. This test list is separate from Brad’s mailing list.'
      : statuses[key];
  if (request.headers.get('Accept')?.includes('application/json'))
    return Response.json({message}, {status, headers: noStore});
  return new Response(
    `<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Brad’s field notes</title><main><h1>${message}</h1><p><a href="/newsletter/">Brad’s newsletter</a></p></main></html>`,
    {status, headers: {...noStore, 'Content-Type': 'text/html; charset=utf-8'}}
  );
}
export async function readFields(request, maxBytes = 2048) {
  if (!request.headers.get('content-type')?.startsWith('application/x-www-form-urlencoded')) return null;
  const reader = request.body?.getReader();
  if (!reader) return null;
  const chunks = [];
  let size = 0;
  for (;;) {
    const {done, value} = await reader.read();
    if (done) break;
    size += value.length;
    if (size > maxBytes) {
      await reader.cancel();
      return null;
    }
    chunks.push(value);
  }
  const bytes = new Uint8Array(size);
  let offset = 0;
  for (const chunk of chunks) {
    bytes.set(chunk, offset);
    offset += chunk.length;
  }
  return new URLSearchParams(new TextDecoder().decode(bytes));
}
// Shared per-network limiter. `scope` keeps each feature's counters separate; the default keeps signup buckets as they were.
export async function withinLimit(db, request, scope = '', max = 12) {
  const now = Math.floor(Date.now() / 1000),
    window = Math.floor(now / 600);
  const {salt} = await db.prepare('SELECT salt FROM newsletter_settings WHERE id=1').first();
  const digest = await crypto.subtle.digest(
    'SHA-256',
    new TextEncoder().encode(
      (scope ? [scope, salt, window] : [salt, window])
        .concat(request.headers.get('CF-Connecting-IP') || 'local')
        .join('|')
    )
  );
  const bucket = Array.from(new Uint8Array(digest), b => b.toString(16).padStart(2, '0')).join('');
  const [, count] = await db.batch([
    db.prepare('DELETE FROM newsletter_limits WHERE expires <= ?').bind(now),
    db
      .prepare(
        'INSERT INTO newsletter_limits VALUES(?,?,1) ON CONFLICT(bucket) DO UPDATE SET requests=requests+1 WHERE requests<? RETURNING requests'
      )
      .bind(bucket, (window + 1) * 600, max)
  ]);
  return Boolean(count.results?.length);
}
export async function newsletterRequest({request, env}, action) {
  if (request.method !== 'POST') return new Response(null, {status: 405, headers: {...noStore, Allow: 'POST'}});
  if (request.headers.get('Origin') !== new URL(request.url).origin)
    return new Response(null, {status: 403, headers: noStore});
  const db = env.NEWSLETTER_DB;
  if (!db) return result(request, 'unavailable', 503);
  try {
    const fields = await readFields(request);
    if (!fields) return result(request, action === 'leave' ? 'invalidLink' : 'invalid', 400);
    if (action === 'leave') {
      const token = fields.get('token') || '';
      if (!/^[a-f0-9-]{36}$/.test(token)) return result(request, 'invalidLink', 400);
      await db
        .prepare(
          'UPDATE newsletter_members SET unsubscribed_at=CURRENT_TIMESTAMP WHERE unsubscribe_key=? AND unsubscribed_at IS NULL'
        )
        .bind(token)
        .run();
      return result(request, 'left');
    }
    if (fields.get('company_url')) return result(request, 'joined');
    const email = (fields.get('email') || '').trim().toLowerCase(),
      source = fields.get('source');
    if (
      email.length > 254 ||
      !/^\S+@[^\s@]+\.[^\s@]+$/.test(email) ||
      email.split('@').length !== 2 ||
      !sources.has(source) ||
      fields.get('consent') !== 'field-notes-v1'
    )
      return result(request, 'invalid', 400);
    if (!(await withinLimit(db, request))) return result(request, 'busy', 429);
    await db
      .prepare(
        'INSERT INTO newsletter_members(email,source,consent_version,unsubscribe_key) VALUES(?,?,?,?) ON CONFLICT(email) DO NOTHING'
      )
      .bind(email, source, 'field-notes-v1', crypto.randomUUID())
      .run();
    return result(request, 'joined');
  } catch {
    return result(request, 'unavailable', 503);
  }
}
export async function exportNewsletter(db, origin = siteOrigin) {
  const head = 'Email,Signup source,Consent,Joined (UTC),Unsubscribe URL\r\n';
  const quote = value =>
    '"' +
    String(value)
      .replace(/^[=+@-]/, "'$&")
      .replaceAll('"', '""') +
    '"';
  // Keyset pagination keeps each D1 result bounded even as the list grows.
  const stream = new ReadableStream({
    async start(controller) {
      const enc = new TextEncoder();
      controller.enqueue(enc.encode(head));
      let after = '';
      for (;;) {
        const {results} = await db
          .prepare(
            'SELECT email,source,consent_version,joined_at,unsubscribe_key FROM newsletter_members WHERE unsubscribed_at IS NULL AND email>? ORDER BY email LIMIT 250'
          )
          .bind(after)
          .all();
        if (!results.length) break;
        controller.enqueue(
          enc.encode(
            results
              .map(
                r =>
                  [
                    r.email,
                    r.source,
                    r.consent_version,
                    r.joined_at,
                    origin + '/newsletter/unsubscribe/#' + r.unsubscribe_key
                  ]
                    .map(quote)
                    .join(',') + '\r\n'
              )
              .join('')
          )
        );
        after = results.at(-1).email;
      }
      controller.close();
    }
  });
  return new Response(stream, {
    headers: {
      ...noStore,
      'Content-Type': 'text/csv; charset=utf-8',
      'Content-Disposition': 'attachment; filename="brad-newsletter.csv"'
    }
  });
}
