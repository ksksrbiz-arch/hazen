// Runs compiled Pages Functions against isolated local D1/R2 and static assets.
import assert from 'node:assert/strict';
import {readFileSync, readdirSync} from 'node:fs';
import path from 'node:path';
import {generateKeyPair, exportJWK, SignJWT} from 'jose';
import {Miniflare, convertV4MiniflareOptions} from 'miniflare';
import {publicListing} from '../server/listings.js';
const root = process.cwd(),
  bundle = path.join(root, '.wrangler/runtime-check');
const {privateKey, publicKey} = await generateKeyPair('RS256'),
  jwk = await exportJWK(publicKey);
jwk.kid = 'runtime-qa';
const auth = {
  ACCESS_TEAM_DOMAIN: 'https://isolated-auth.example',
  ACCESS_AUD: 'isolated-qa',
  EDITOR_EMAILS: 'qa@example.com'
};
const token = await new SignJWT({email: 'qa@example.com'})
  .setProtectedHeader({alg: 'RS256', kid: 'runtime-qa'})
  .setSubject('qa')
  .setIssuer(auth.ACCESS_TEAM_DOMAIN)
  .setAudience(auth.ACCESS_AUD)
  .setExpirationTime('5m')
  .sign(privateKey);
const emailCalls = [];
const mf = new Miniflare(
  convertV4MiniflareOptions({
    rootPath: bundle,
    modules: true,
    scriptPath: path.join(bundle, 'index.js'),
    compatibilityDate: '2026-10-10',
    bindings: {
      ...auth,
      CF_ACCOUNT_ID: 'qa-account',
      INQUIRY_FROM: 'website@qa.example',
      INQUIRY_EMAIL_TOKEN: 'qa-token'
    },
    outboundService: async request => {
      const url = new URL(request.url);
      if (url.origin === auth.ACCESS_TEAM_DOMAIN) return Response.json({keys: [jwk]});
      if (url.href === 'https://api.cloudflare.com/client/v4/accounts/qa-account/email/sending/send') {
        emailCalls.push({auth: request.headers.get('authorization'), body: await request.json()});
        return Response.json({
          success: true,
          result: {delivered: ['b.hazen@hotmail.com'], permanent_bounces: [], queued: [], suppressed_recipients: []}
        });
      }
      return new Response('No external network in QA', {status: 403});
    },
    d1Databases: ['DB', 'NEWSLETTER_DB'],
    r2Buckets: ['PHOTOS'],
    serviceBindings: {
      ASSETS: async request => {
        const pathname = new URL(request.url).pathname;
        try {
          return new Response(
            readFileSync(path.join(root, 'dist', pathname, pathname.endsWith('/') ? 'index.html' : '')),
            {headers: {'Content-Type': 'text/html'}}
          );
        } catch {
          return new Response('Not found', {status: 404});
        }
      }
    }
  })
);
try {
  const searchWidget = await mf.dispatchFetch('https://bradhazen.com/search-widget/');
  assert.equal(searchWidget.status, 200);
  assert.equal(searchWidget.headers.get('x-robots-tag'), 'noindex, nofollow');
  assert.equal(searchWidget.headers.get('x-frame-options'), 'SAMEORIGIN');
  const searchHTML = await searchWidget.text();
  assert.ok(searchHTML.includes('search-filters'));
  const {chromium} = await import('@playwright/test');
  const browser = await chromium.launch({executablePath: process.env.PW_CHROMIUM});
  try {
    const page = await browser.newPage();
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));
    await page.route('https://bradhazen.realtypronw.net/**', route => route.abort());
    await page.route('https://bradhazen.com/search-widget/', route =>
      route.fulfill({contentType: 'text/html', body: searchHTML})
    );
    await page.goto('https://bradhazen.com/search-widget/');
    assert.equal(await page.evaluate(() => window.YLOPO_WIDGETS.domain), 'bradhazen.realtypronw.net');
    assert.deepEqual(errors, []);
  } finally {
    await browser.close();
  }
  const liveHome = await mf.dispatchFetch('https://bradhazen.com/');
  assert.equal(liveHome.headers.get('x-robots-tag'), 'index, follow');
  const liveHTML = await liveHome.text();
  assert.ok(liveHTML.includes('content="index,follow,max-image-preview:large"'));
  assert.ok(liveHTML.includes('rel="canonical" href="https://bradhazen.com/"'));
  assert.ok(!liveHTML.includes('Design preview'));
  const previewHome = await mf.dispatchFetch('https://hazen-ci5.pages.dev/');
  assert.equal(previewHome.headers.get('x-robots-tag'), 'noindex, nofollow');
  assert.ok((await previewHome.text()).includes('content="noindex,nofollow"'));
  const liveCommunity = await mf.dispatchFetch('https://bradhazen.com/communities/camas/');
  assert.equal(liveCommunity.status, 200);
  assert.equal(liveCommunity.headers.get('x-robots-tag'), 'index, follow');
  for (const host of ['bradhazen.com', 'hazen-ci5.pages.dev']) {
    const robots = await (await mf.dispatchFetch(`https://${host}/robots.txt`)).text();
    assert.equal(robots.includes('Sitemap:'), host === 'bradhazen.com');
    const sitemap = await mf.dispatchFetch(`https://${host}/sitemap.xml`);
    assert.equal(sitemap.status, host === 'bradhazen.com' ? 200 : 404);
    if (host === 'bradhazen.com') {
      const xml = await sitemap.text();
      assert.ok(xml.includes('https://bradhazen.com/brads-listings/'));
      assert.match(
        xml,
        /<loc>https:\/\/bradhazen\.com\/fishing-with-brad\/columbia-river-salmon\/<\/loc><lastmod>2026-12-09<\/lastmod>/
      );
      for (const excluded of ['/studio/', '/properties/', '/listing-widget/', '/agent-login/', '/blog/'])
        assert.ok(!xml.includes(excluded));
    }
  }
  const www = await mf.dispatchFetch('https://www.bradhazen.com/search/?source=test', {redirect: 'manual'});
  assert.equal(www.status, 301);
  assert.equal(www.headers.get('location'), 'https://bradhazen.com/search/?source=test');
  for (const route of ['/studio/', '/api/admin/listings', '/missing-page/']) {
    const privatePage = await mf.dispatchFetch('https://bradhazen.com' + route);
    assert.notEqual(privatePage.headers.get('x-robots-tag'), 'index, follow');
    assert.ok(privatePage.status >= 400);
  }
  const audience = await mf.getD1Database('NEWSLETTER_DB');
  const schema = readFileSync(path.join(root, 'database/newsletter/001_audience.sql'), 'utf8');
  for (const sql of schema.split(';').filter(s => s.trim())) await audience.prepare(sql).run();
  const endpoint = 'https://bradhazen.com/api/newsletter/';
  const submit = (action, fields) =>
    mf.dispatchFetch(endpoint + action, {
      method: 'POST',
      headers: {
        Origin: 'https://bradhazen.com',
        Accept: 'application/json',
        'Content-Type': 'application/x-www-form-urlencoded'
      },
      body: new URLSearchParams(fields).toString()
    });
  const fields = {email: 'subscriber@example.test', source: 'homeowner', consent: 'field-notes-v1'};
  assert.equal((await submit('join', {...fields, consent: ''})).status, 400);
  assert.equal((await submit('join', fields)).status, 200);
  assert.equal((await submit('join', fields)).status, 200);
  const member = await audience.prepare('SELECT * FROM newsletter_members').all();
  assert.equal(member.results.length, 1);
  const inquirySchema = readFileSync(path.join(root, 'database/newsletter/002_inquiries.sql'), 'utf8');
  for (const sql of inquirySchema.split(';').filter(s => s.replace(/^--.*$/gm, '').trim()))
    await audience.prepare(sql).run();
  const inquiry = (extra = {}) =>
    mf.dispatchFetch('https://bradhazen.com/api/inquiry', {
      method: 'POST',
      headers: {
        Origin: 'https://bradhazen.com',
        Accept: 'application/json',
        'Content-Type': 'application/x-www-form-urlencoded'
      },
      body: new URLSearchParams({
        formType: 'contact',
        name: 'Runtime QA',
        email: 'qa-visitor@example.test',
        interest: 'Buying a home',
        ...extra
      }).toString()
    });
  assert.equal((await mf.dispatchFetch('https://bradhazen.com/api/inquiry')).status, 405);
  assert.equal((await inquiry({email: 'nope'})).status, 400);
  const confirmed = await inquiry();
  assert.equal(confirmed.status, 200);
  assert.equal(confirmed.headers.get('cache-control'), 'private, no-store');
  assert.equal(emailCalls.length, 1);
  assert.equal(emailCalls[0].auth, 'Bearer qa-token');
  assert.equal(emailCalls[0].body.to, 'b.hazen@hotmail.com');
  assert.equal(emailCalls[0].body.reply_to.address, 'qa-visitor@example.test');
  const stored = await audience.prepare('SELECT email, delivery FROM inquiries').all();
  assert.deepEqual(stored.results, [{email: 'qa-visitor@example.test', delivery: 'sent'}]);
  const exportUrl = 'https://bradhazen.com/api/admin/newsletter-export';
  assert.equal((await mf.dispatchFetch(exportUrl)).status, 401);
  const download = () => mf.dispatchFetch(exportUrl, {headers: {'cf-access-jwt-assertion': token}});
  assert.match(await (await download()).text(), /subscriber@example.test/);
  assert.equal((await submit('leave', {token: member.results[0].unsubscribe_key})).status, 200);
  await submit('join', fields);
  assert.doesNotMatch(await (await download()).text(), /subscriber@example.test/);
  const DB = await mf.getD1Database('DB');
  for (const name of readdirSync(path.join(root, 'database/cloudflare')).sort())
    for (const sql of readFileSync(path.join(root, 'database/cloudflare', name), 'utf8')
      .split(';')
      .filter(s => s.replace(/^--.*$/gm, '').trim()))
      await DB.prepare(sql).run();
  const id = '8caa1a53-05bd-4212-9c9c-a487cc334550',
    file = 'listing-8caa1a53-05bd-4212-9c9c-a487cc334551.webp';
  const draft = {
    slug: 'isolated-runtime-qa',
    title: 'QA house <test>',
    address: 'Test data only',
    price: 100,
    beds: 3,
    status: 'Active',
    description: 'Test description',
    attribution: 'QA',
    permissionNote: 'INTERNAL_QA_NOTE',
    updatedAt: '2026-10-10',
    images: [{file, alt: 'Test photo'}],
    featured: true,
    published: false
  };
  await DB.prepare('INSERT INTO listings(id,draft_json,published_json,updated_at,updated_by) VALUES(?,?,?,?,?)')
    .bind(id, JSON.stringify(draft), JSON.stringify(publicListing(draft)), 'now', 'QA')
    .run();
  const PHOTOS = await mf.getR2Bucket('PHOTOS');
  await PHOTOS.put(id + '/' + file, readFileSync(path.join(root, 'src/assets/river-hero-mobile.webp')), {
    httpMetadata: {contentType: 'image/webp'}
  });
  for (const route of ['/', '/properties/', '/properties/isolated-runtime-qa/']) {
    const response = await mf.dispatchFetch('https://qa.example' + route),
      html = await response.text();
    assert.equal(response.status, 200);
    assert.ok(html.includes(route === '/' ? 'id="brad-mls-listings"' : 'QA house &lt;test&gt;'));
    assert.ok(!html.includes('INTERNAL_QA_NOTE'));
    assert.equal(response.headers.get('cache-control'), 'no-store');
    assert.equal(response.headers.get('x-frame-options'), 'DENY');
    assert.ok(response.headers.get('content-security-policy').includes("script-src 'self'"));
  }
  const filtered = await (await mf.dispatchFetch('https://qa.example/properties/?min=100&max=100&beds=3')).text();
  assert.ok(filtered.includes('QA house &lt;test&gt;'));
  assert.ok(filtered.includes('1 of 1 property shown'));
  assert.ok(filtered.includes('3+ bedrooms'));
  const unmatched = await (await mf.dispatchFetch('https://qa.example/properties/?max=99')).text();
  assert.ok(!unmatched.includes('QA house &lt;test&gt;'));
  assert.ok(unmatched.includes('No listings match your filters'));
  for (const route of [
    '/studio/',
    '/studio/guide/',
    '/studio/guide/listing-studio-guide.txt',
    '/studio/preview/' + id + '/',
    '/api/admin/listings'
  ])
    assert.equal((await mf.dispatchFetch('https://qa.example' + route)).status, 401);
  for (const route of ['/studio/guide/', '/studio/guide/listing-studio-guide.txt']) {
    const response = await mf.dispatchFetch('https://qa.example' + route, {
      headers: {'cf-access-jwt-assertion': token}
    });
    assert.equal(response.status, 200);
    assert.equal(response.headers.get('cache-control'), 'private, no-store');
    assert.ok((await response.text()).includes('Publish'));
  }
  const previewURL = 'https://qa.example/studio/preview/' + id + '/';
  const preview = await mf.dispatchFetch(previewURL, {headers: {'cf-access-jwt-assertion': token}}),
    previewHTML = await preview.text();
  assert.equal(preview.status, 200);
  assert.equal(preview.headers.get('cache-control'), 'private, no-store');
  assert.equal(preview.headers.get('referrer-policy'), 'no-referrer');
  assert.ok(previewHTML.includes('Private saved-draft preview'));
  assert.ok(previewHTML.includes('/api/admin/listings/' + id + '/photos/' + file));
  assert.ok(!previewHTML.includes('INTERNAL_QA_NOTE'));
  assert.ok(!previewHTML.includes('og:image'));
  assert.ok(!previewHTML.includes('data-share-property'));
  const invalidPreview = await mf.dispatchFetch('https://qa.example/studio/preview/not-an-id/', {
    headers: {'cf-access-jwt-assertion': token}
  });
  assert.equal(invalidPreview.status, 404);
  const nonEditor = await new SignJWT({email: 'outsider@example.com'})
    .setProtectedHeader({alg: 'RS256', kid: 'runtime-qa'})
    .setSubject('outsider')
    .setIssuer(auth.ACCESS_TEAM_DOMAIN)
    .setAudience(auth.ACCESS_AUD)
    .setExpirationTime('5m')
    .sign(privateKey);
  assert.equal((await mf.dispatchFetch(previewURL, {headers: {'cf-access-jwt-assertion': nonEditor}})).status, 401);
  for (const route of ['/studio/guide/', '/studio/guide/listing-studio-guide.txt'])
    assert.equal(
      (await mf.dispatchFetch('https://qa.example' + route, {headers: {'cf-access-jwt-assertion': nonEditor}})).status,
      401
    );
  const privatePhoto = await mf.dispatchFetch('https://qa.example/api/admin/listings/' + id + '/photos/' + file, {
    headers: {'cf-access-jwt-assertion': token}
  });
  assert.equal(privatePhoto.status, 200);
  const mediaURL = 'https://qa.example/media/' + id + '/' + file;
  const media = await mf.dispatchFetch(mediaURL);
  assert.equal(media.status, 200);
  const etag = media.headers.get('etag');
  assert.ok(etag);
  assert.ok(media.headers.get('cache-control').includes('private, no-cache'));
  assert.equal(media.headers.get('x-frame-options'), 'DENY');
  const head = await mf.dispatchFetch(mediaURL, {method: 'HEAD'});
  assert.equal(head.status, 200);
  assert.equal(await head.text(), '');
  assert.equal(head.headers.get('etag'), etag);
  assert.ok(Number(head.headers.get('content-length')) > 0);
  const unchanged = await mf.dispatchFetch(mediaURL, {headers: {'If-None-Match': etag}});
  assert.equal(unchanged.status, 304);
  assert.equal(await unchanged.text(), '');
  assert.equal(unchanged.headers.get('etag'), etag);

  await DB.prepare('UPDATE listings SET published_json=NULL WHERE id=?').bind(id).run();
  assert.equal((await mf.dispatchFetch(mediaURL)).status, 404);
  assert.equal((await mf.dispatchFetch(mediaURL, {headers: {'If-None-Match': etag}})).status, 404);
  const missing = await mf.dispatchFetch('https://qa.example/properties/isolated-runtime-qa/');
  assert.equal(missing.status, 404);
  const missingHTML = await missing.text();
  assert.ok(missingHTML.includes('Property page unavailable'));
  assert.ok(missingHTML.includes('recovery-header'));
  assert.ok(missingHTML.includes('href="/brads-listings/"'));
  assert.ok(!missingHTML.includes('INTERNAL_QA_NOTE'));
  assert.equal(missing.headers.get('cache-control'), 'no-store');
  const emptyCollection = await (await mf.dispatchFetch('https://qa.example/properties/')).text();
  assert.ok(emptyCollection.includes('Your next property conversation starts here.'));
  assert.ok(emptyCollection.includes('No listings published yet'));
  const homepage = await (await mf.dispatchFetch('https://qa.example/')).text();
  assert.ok(!homepage.includes('QA house'));
  await DB.prepare('DROP TABLE listings').run();
  const resilientHome = await mf.dispatchFetch('https://qa.example/'),
    resilientHTML = await resilientHome.text();
  assert.equal(resilientHome.status, 200);
  assert.equal(resilientHTML, homepage);
  assert.ok(resilientHTML.includes('id="brad-mls-listings"'));
  assert.ok(resilientHTML.includes('/listing-widget/'));
  assert.ok(!resilientHTML.includes('QA house'));
  assert.equal(resilientHome.headers.get('cache-control'), 'no-store');
  const unavailable = await mf.dispatchFetch('https://qa.example/properties/');
  assert.equal(unavailable.status, 503);
  assert.ok((await unavailable.text()).includes('Listings temporarily unavailable'));
  assert.equal(unavailable.headers.get('cache-control'), 'no-store');
  assert.equal(unavailable.headers.get('x-frame-options'), 'DENY');
  console.log(
    'Compiled runtime verified: featured cards, collection/detail pages, private notes, auth rejection, media, unpublication and authenticated saved-draft previews.'
  );
} finally {
  await mf.dispose();
}
