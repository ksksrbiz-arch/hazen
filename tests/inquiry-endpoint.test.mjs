import test from 'node:test';
import assert from 'node:assert/strict';
import {DatabaseSync} from 'node:sqlite';
import {readFileSync} from 'node:fs';
import {inquiryRequest, validateInquiry, emailConfig} from '../server/inquiry.js';
import {onRequest} from '../functions/api/inquiry/index.js';

function db() {
  const sqlite = new DatabaseSync(':memory:');
  for (const name of ['001_audience.sql', '002_inquiries.sql'])
    sqlite.exec(readFileSync('database/newsletter/' + name, 'utf8'));
  const prepare = sql => {
    let params = [];
    const stmt = {
      bind(...args) {
        params = args;
        return stmt;
      },
      async first() {
        return sqlite.prepare(sql).get(...params) || null;
      },
      async all() {
        return {results: sqlite.prepare(sql).all(...params)};
      },
      async run() {
        // RETURNING statements must be read, not run.
        return /RETURNING/i.test(sql)
          ? {results: sqlite.prepare(sql).all(...params)}
          : {meta: sqlite.prepare(sql).run(...params)};
      }
    };
    return stmt;
  };
  return {
    sqlite,
    prepare,
    async batch(statements) {
      const out = [];
      for (const s of statements) out.push(await s.run());
      return out;
    }
  };
}
const origin = 'https://bradhazen.com';
const env = extra => ({
  NEWSLETTER_DB: db(),
  INQUIRY_EMAIL_TOKEN: 'test-token',
  CF_ACCOUNT_ID: 'acct123',
  INQUIRY_FROM: 'website@bradhazen.com',
  ...extra
});
const valid = {
  formType: 'sell',
  name: 'Jordan Lee',
  email: 'jordan@example.com',
  interest: 'Selling a home',
  location: '123 Main St, Camas',
  timing: 'Within 3 months',
  message: 'Thinking about listing in spring.'
};
const post = (fields, headers = {}) =>
  new Request(origin + '/api/inquiry', {
    method: 'POST',
    headers: {Origin: origin, 'Content-Type': 'application/x-www-form-urlencoded', ...headers},
    body: new URLSearchParams(fields)
  });
const okFetch = () => {
  const calls = [];
  const fetcher = async (url, init) => {
    calls.push({url, init, body: JSON.parse(init.body)});
    return Response.json({
      success: true,
      errors: [],
      messages: [],
      result: {
        message_id: 'm1',
        delivered: ['b.hazen@hotmail.com'],
        permanent_bounces: [],
        queued: [],
        suppressed_recipients: []
      }
    });
  };
  return {calls, fetcher};
};

test('A valid inquiry is stored, emailed to Brad with the visitor as reply-to, and confirmed', async () => {
  const e = env(),
    {calls, fetcher} = okFetch();
  const response = await inquiryRequest({request: post(valid), env: e}, fetcher);
  assert.equal(response.status, 200);
  assert.match((await response.json()).message, /sent to Brad/);
  assert.equal(calls.length, 1);
  assert.equal(calls[0].url, 'https://api.cloudflare.com/client/v4/accounts/acct123/email/sending/send');
  assert.equal(calls[0].init.headers.Authorization, 'Bearer test-token');
  assert.equal(calls[0].body.to, 'b.hazen@hotmail.com');
  assert.equal(calls[0].body.from.address, 'website@bradhazen.com');
  assert.equal(calls[0].body.reply_to.address, 'jordan@example.com');
  assert.equal(calls[0].body.subject, 'Website inquiry: Selling a home');
  assert.match(calls[0].body.text, /Name: Jordan Lee/);
  assert.match(calls[0].body.text, /Thinking about listing in spring\./);
  const [row, ...rest] = e.NEWSLETTER_DB.sqlite.prepare('SELECT * FROM inquiries').all();
  assert.equal(rest.length, 0);
  assert.equal(row.delivery, 'sent');
  assert.equal(row.email, 'jordan@example.com');
});

test('Responses are never cached or indexed, and the endpoint is POST-only and same-origin', async () => {
  const {fetcher} = okFetch();
  const response = await inquiryRequest({request: post(valid), env: env()}, fetcher);
  assert.equal(response.headers.get('Cache-Control'), 'private, no-store');
  assert.equal(response.headers.get('X-Robots-Tag'), 'noindex, nofollow');
  const get = await onRequest({request: new Request(origin + '/api/inquiry'), env: env()});
  assert.equal(get.status, 405);
  assert.equal(get.headers.get('Allow'), 'POST');
  const cross = await inquiryRequest({request: post(valid, {Origin: 'https://evil.example'}), env: env()}, fetcher);
  assert.equal(cross.status, 403);
});

test('Without a database or email credentials nothing is claimed as sent (the page falls back to a draft)', async () => {
  const {calls, fetcher} = okFetch();
  for (const broken of [
    {NEWSLETTER_DB: undefined},
    {INQUIRY_EMAIL_TOKEN: undefined},
    {INQUIRY_FROM: ''},
    {CF_ACCOUNT_ID: ''}
  ]) {
    const response = await inquiryRequest({request: post(valid), env: env(broken)}, fetcher);
    assert.equal(response.status, 503);
  }
  assert.equal(calls.length, 0);
});

test('A failed email send is recorded and reported as unavailable, not as sent', async () => {
  const e = env();
  const response = await inquiryRequest(
    {request: post(valid), env: e},
    async () => new Response('{"errors":[{"code":10208}]}', {status: 403})
  );
  assert.equal(response.status, 503);
  const row = e.NEWSLETTER_DB.sqlite.prepare('SELECT delivery, delivery_detail FROM inquiries').get();
  assert.equal(row.delivery, 'failed');
  assert.equal(row.delivery_detail, 'email_403');
});

test('A failed status write after confirmed delivery still reports sent and leaves the row pending for reconciliation', async () => {
  const e = env(),
    {fetcher} = okFetch(),
    realPrepare = e.NEWSLETTER_DB.prepare;
  e.NEWSLETTER_DB.prepare = sql => {
    const stmt = realPrepare(sql);
    if (/SET delivery='sent'/.test(sql)) stmt.run = async () => Promise.reject(new Error('d1_down'));
    return stmt;
  };
  const response = await inquiryRequest({request: post(valid), env: e}, fetcher);
  assert.equal(response.status, 200);
  const row = e.NEWSLETTER_DB.sqlite.prepare('SELECT delivery FROM inquiries').get();
  assert.equal(row.delivery, 'pending');
});

test('A 200 response that bounced, was suppressed or confirmed nothing is not reported as sent', async () => {
  const result = (extra = {}) => ({
    delivered: [],
    permanent_bounces: [],
    queued: [],
    suppressed_recipients: [],
    ...extra
  });
  const cases = {
    email_bounced: {success: true, result: result({permanent_bounces: ['b.hazen@hotmail.com']})},
    email_bounced_suppressed: {success: true, result: result({suppressed_recipients: ['b.hazen@hotmail.com']})},
    email_rejected: {success: false, errors: [{code: 1}], result: null},
    email_unconfirmed: {success: true, result: result()}
  };
  for (const [expected, body] of Object.entries(cases)) {
    const e = env();
    const response = await inquiryRequest({request: post(valid), env: e}, async () => Response.json(body));
    assert.equal(response.status, 503, expected);
    const row = e.NEWSLETTER_DB.sqlite.prepare('SELECT delivery, delivery_detail FROM inquiries').get();
    assert.equal(row.delivery, 'failed');
    assert.equal(row.delivery_detail, expected.replace('_suppressed', ''));
  }
  const queued = await inquiryRequest({request: post(valid), env: env()}, async () =>
    Response.json({success: true, result: result({queued: ['b.hazen@hotmail.com']})})
  );
  assert.equal(queued.status, 200);
  const garbage = await inquiryRequest(
    {request: post(valid), env: env()},
    async () => new Response('ok', {status: 200})
  );
  assert.equal(garbage.status, 503);
});

test('A network error while emailing is also reported as unavailable', async () => {
  const response = await inquiryRequest({request: post(valid), env: env()}, async () => {
    throw new TypeError('network');
  });
  assert.equal(response.status, 503);
});

test('Invalid input is rejected without storing or emailing', async () => {
  const e = env(),
    {calls, fetcher} = okFetch();
  const cases = [
    {name: ''},
    {email: 'not-an-email'},
    {email: 'a@b.com, c@d.com'},
    {interest: 'Free money'},
    {formType: 'admin'},
    {timing: 'whenever'},
    {sellerGoal: 'anything'},
    {name: 'x'.repeat(101)},
    {message: 'x'.repeat(1501)},
    {interest: 'A home assessment', location: ''}
  ];
  for (const change of cases) {
    const response = await inquiryRequest({request: post({...valid, ...change}), env: e}, fetcher);
    assert.equal(response.status, 400, JSON.stringify(change).slice(0, 60));
  }
  assert.equal(calls.length, 0);
  assert.equal(e.NEWSLETTER_DB.sqlite.prepare('SELECT COUNT(*) AS n FROM inquiries').get().n, 0);
});

test('Oversized or wrongly typed bodies are rejected', async () => {
  const {fetcher} = okFetch();
  const big = await inquiryRequest({request: post({...valid, message: 'x'.repeat(9000)}), env: env()}, fetcher);
  assert.equal(big.status, 400);
  const json = await inquiryRequest(
    {
      request: new Request(origin + '/api/inquiry', {
        method: 'POST',
        headers: {Origin: origin, 'Content-Type': 'application/json'},
        body: JSON.stringify(valid)
      }),
      env: env()
    },
    fetcher
  );
  assert.equal(json.status, 400);
});

test('Control characters cannot reach the subject, reply-to or stored record', () => {
  const result = validateInquiry(
    new URLSearchParams({...valid, name: 'Jo\r\nBcc: spam@example.com', phone: '555\u0000-1212'})
  );
  assert.deepEqual(result.errors, undefined);
  assert.equal(result.values.name, 'Jo Bcc: spam@example.com');
  assert.equal(result.values.phone, '555 -1212');
  const multi = validateInquiry(new URLSearchParams({...valid, message: 'line one\r\nline two\u0000'}));
  assert.equal(multi.values.message, 'line one\nline two');
  assert.doesNotMatch(result.body.split('\n')[0], /[\r]/);
  assert.equal(
    validateInquiry(new URLSearchParams({...valid, email: 'a@b.com\r\nBcc: x@y.com'})).errors?.includes('email'),
    true
  );
});

test('The honeypot looks successful to bots but sends and stores nothing', async () => {
  const e = env(),
    {calls, fetcher} = okFetch();
  const response = await inquiryRequest(
    {request: post({...valid, company_url: 'https://spam.example'}), env: e},
    fetcher
  );
  assert.equal(response.status, 200);
  assert.equal(calls.length, 0);
  assert.equal(e.NEWSLETTER_DB.sqlite.prepare('SELECT COUNT(*) AS n FROM inquiries').get().n, 0);
});

test('Each network may send five inquiries per window; the sixth is limited', async () => {
  const e = env(),
    {fetcher} = okFetch();
  const statuses = [];
  for (let i = 0; i < 6; i++)
    statuses.push(
      (await inquiryRequest({request: post(valid, {'CF-Connecting-IP': '203.0.113.9'}), env: e}, fetcher)).status
    );
  assert.deepEqual(statuses, [200, 200, 200, 200, 200, 429]);
  const other = await inquiryRequest({request: post(valid, {'CF-Connecting-IP': '203.0.113.10'}), env: e}, fetcher);
  assert.equal(other.status, 200);
});

test('Inquiry and newsletter limits do not share counters', async () => {
  const {withinLimit} = await import('../server/newsletter.js');
  const database = db(),
    request = post(valid, {'CF-Connecting-IP': '203.0.113.20'});
  for (let i = 0; i < 12; i++) assert.equal(await withinLimit(database, request), true);
  assert.equal(await withinLimit(database, request), false);
  assert.equal(await withinLimit(database, request, 'inquiry', 5), true);
});

test('INQUIRY_TO overrides the default recipient; credentials are read only from the environment', () => {
  assert.equal(emailConfig({}), null);
  assert.equal(emailConfig(env()).to, 'b.hazen@hotmail.com');
  assert.equal(emailConfig(env({INQUIRY_TO: 'other@example.com'})).to, 'other@example.com');
  for (const file of ['server/inquiry.js', 'src/site.js', 'scripts/inquiry.mjs'])
    assert.doesNotMatch(readFileSync(file, 'utf8'), /Bearer [A-Za-z0-9_-]{20,}/);
});

// Turnstile: enforced only when both TURNSTILE_SECRET and TURNSTILE_SITE_KEY are set.
const turnstileEnv = extra => env({TURNSTILE_SECRET: 'secret-xyz', TURNSTILE_SITE_KEY: '0x4AAAAAAAtest0000', ...extra});
const verifyFetch = (verdict, mail = okFetch()) => {
  const verifies = [];
  const fetcher = async (url, init) => {
    if (String(url).includes('/turnstile/v0/siteverify')) {
      verifies.push({url, body: new URLSearchParams(init.body)});
      if (verdict instanceof Error) throw verdict;
      return verdict instanceof Response ? verdict : Response.json(verdict);
    }
    return mail.fetcher(url, init);
  };
  return {verifies, mail, fetcher};
};
const good = {success: true, action: 'inquiry', hostname: 'bradhazen.com'};
const withToken = (extra = {}) =>
  post({...valid, 'cf-turnstile-response': 'tok-1', ...extra}, {'CF-Connecting-IP': '203.0.113.9'});

test('Turnstile is not enforced until both the secret and the site key are configured', async () => {
  for (const partial of [{TURNSTILE_SECRET: 'only-secret'}, {TURNSTILE_SITE_KEY: '0x4AAAAAAAtest0000'}, {}]) {
    const {verifies, fetcher, mail} = verifyFetch(good);
    const response = await inquiryRequest({request: post(valid), env: env(partial)}, fetcher);
    assert.equal(response.status, 200);
    assert.equal(verifies.length, 0);
    assert.equal(mail.calls.length, 1);
  }
});

test('A verified Turnstile token lets the inquiry through, and siteverify gets the secret, token and visitor IP', async () => {
  const {verifies, fetcher, mail} = verifyFetch(good);
  const response = await inquiryRequest({request: withToken(), env: turnstileEnv()}, fetcher);
  assert.equal(response.status, 200);
  assert.equal(verifies.length, 1);
  assert.equal(verifies[0].url, 'https://challenges.cloudflare.com/turnstile/v0/siteverify');
  assert.equal(verifies[0].body.get('secret'), 'secret-xyz');
  assert.equal(verifies[0].body.get('response'), 'tok-1');
  assert.equal(verifies[0].body.get('remoteip'), '203.0.113.9');
  assert.equal(mail.calls.length, 1);
});

test('A missing, rejected, mis-scoped or unverifiable Turnstile token stores and sends nothing', async () => {
  const cases = [
    ['missing token', post(valid), good],
    ['rejected', withToken(), {success: false, 'error-codes': ['invalid-input-response']}],
    ['wrong action', withToken(), {...good, action: 'newsletter'}],
    ['wrong hostname', withToken(), {...good, hostname: 'evil.example'}],
    ['siteverify HTTP error', withToken(), new Response('nope', {status: 500})],
    ['siteverify unreachable', withToken(), new Error('network')],
    ['oversized token', withToken({'cf-turnstile-response': 'x'.repeat(2049)}), good]
  ];
  for (const [label, request, verdict] of cases) {
    const e = turnstileEnv(),
      {fetcher, mail} = verifyFetch(verdict);
    const response = await inquiryRequest({request, env: e}, fetcher);
    assert.equal(response.status, 403, label);
    assert.match((await response.json()).message, /could not verify/i, label);
    assert.equal(mail.calls.length, 0, label);
    assert.equal(e.NEWSLETTER_DB.sqlite.prepare('SELECT COUNT(*) AS n FROM inquiries').get().n, 0, label);
  }
});

test('Honeypot and validation still answer before Turnstile is consulted', async () => {
  const {verifies, fetcher} = verifyFetch(good);
  const trapped = await inquiryRequest(
    {request: post({...valid, company_url: 'spam.example'}), env: turnstileEnv()},
    fetcher
  );
  assert.equal(trapped.status, 200);
  const invalid = await inquiryRequest({request: post({...valid, email: 'bad'}), env: turnstileEnv()}, fetcher);
  assert.equal(invalid.status, 400);
  assert.equal(verifies.length, 0);
});

test('The middleware adds the site key to inquiry pages and widens the CSP only when Turnstile is configured', async () => {
  const {withSiteKey} = await import('../server/turnstile.js');
  const {withTurnstileCsp, securityHeaders, secureResponse} = await import('../server/response-security.js');
  const page = () =>
    new Response('<main><form class="inquiry-form" data-inquiry="contact"></form></main>', {
      headers: {'Content-Type': 'text/html; charset=utf-8', 'Content-Length': '999'}
    });
  const keyed = await (await withSiteKey(page(), '0x4AAAAAAAtest0000')).text();
  assert.match(keyed, /<form class="inquiry-form" data-turnstile-sitekey="0x4AAAAAAAtest0000" data-inquiry="contact">/);
  const other = new Response('<p>no form</p>', {headers: {'Content-Type': 'text/html'}});
  assert.equal(await (await withSiteKey(other, '0x4AAAAAAAtest0000')).text(), '<p>no form</p>');
  const json = new Response('{"a":1}', {headers: {'Content-Type': 'application/json'}});
  assert.equal(await (await withSiteKey(json, '0x4AAAAAAAtest0000')).text(), '{"a":1}');
  const plain = secureResponse(page()).headers.get('Content-Security-Policy');
  assert.doesNotMatch(plain, /challenges\.cloudflare\.com/);
  const widened = secureResponse(page(), {turnstile: true}).headers.get('Content-Security-Policy');
  assert.match(widened, /script-src 'self' https:\/\/challenges\.cloudflare\.com/);
  assert.match(widened, /frame-src 'self' https:\/\/challenges\.cloudflare\.com/);
  assert.doesNotMatch(widened, /unsafe-inline|unsafe-eval/);
  assert.equal(withTurnstileCsp(securityHeaders['Content-Security-Policy']), widened);
});
