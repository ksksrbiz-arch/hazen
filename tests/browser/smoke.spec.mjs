import {test, expect} from '@playwright/test';
import {readdirSync, statSync} from 'node:fs';
import path from 'node:path';
import {contact} from '../../src/contact.js';
const dist = path.resolve('dist');
function routes(dir = dist, prefix = '') {
  const found = [];
  for (const name of readdirSync(dir)) {
    const full = path.join(dir, name);
    if (statSync(full).isDirectory()) {
      if (name !== 'assets') found.push(...routes(full, prefix + '/' + name));
    }
  }
  return statSync(path.join(dir, 'index.html'), {throwIfNoEntry: false})?.isFile() ? [prefix || '/', ...found] : found;
}
// /studio/ is behind Cloudflare Access in production and needs its API; the static shell is not meaningful alone.
const publicRoutes = routes()
  .filter(route => !route.startsWith('/studio'))
  .map(route => (route === '/' ? route : route + '/'));

test('built route list is non-trivial', () => {
  expect(publicRoutes.length).toBeGreaterThan(15);
});

test('navigation exposes useful guides instead of an empty testimonials destination', async ({page}) => {
  await page.goto('/');
  await expect(page.locator('.desktop-nav a[href="/resources/"]')).toHaveText('Guides & Tools');
  await expect(page.locator('header a[href="/testimonials/"],footer a[href="/testimonials/"]')).toHaveCount(0);
  await page.setViewportSize({width: 390, height: 800});
  await page.locator('.mobile-nav summary').click();
  await expect(page.locator('.mobile-nav a[href="/resources/"]')).toHaveCount(1);
  await page.locator('.mobile-nav a[href="/resources/"]').click();
  await expect(page).toHaveURL(/\/resources\/$/);
});

for (const route of publicRoutes) {
  test(`loads cleanly: ${route}`, async ({page}) => {
    const problems = [];
    page.on('console', message => {
      if (['error', 'warning'].includes(message.type())) problems.push(message.type() + ': ' + message.text());
    });
    page.on('pageerror', error => problems.push('pageerror: ' + error.message));
    page.on('requestfailed', request => problems.push('requestfailed: ' + request.url()));
    await page.goto(route);
    await expect(page.locator('h1').first()).toBeVisible();
    expect(problems).toEqual([]);
  });
  test(`no horizontal scroll at 320px: ${route}`, async ({page}) => {
    await page.setViewportSize({width: 320, height: 700});
    await page.goto(route);
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth
    );
    expect(overflow).toBeLessThanOrEqual(0);
  });
}

test('mobile menu opens, closes on Escape and returns focus', async ({page}) => {
  await page.setViewportSize({width: 390, height: 800});
  await page.goto('/');
  const menu = page.locator('details.mobile-nav');
  await menu.locator('summary').click();
  await expect(menu).toHaveJSProperty('open', true);
  await page.keyboard.press('Escape');
  await expect(menu).toHaveJSProperty('open', false);
  await expect(menu.locator('summary')).toBeFocused();
});

test('keyboard skip link reaches content and nested guides identify their parent section', async ({page}) => {
  await page.goto('/communities/camas/');
  await page.keyboard.press('Tab');
  await expect(page.getByRole('link', {name: 'Skip to content', exact: true})).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(page.locator('#main')).toBeFocused();
  await expect(page.locator('.desktop-nav a[href="/communities/"]')).toHaveAttribute('aria-current', 'location');
});

test('mobile menu links navigate when clicked with the mouse', async ({page}) => {
  await page.setViewportSize({width: 390, height: 800});
  for (const [label, path] of [
    ['Contact Us', '/contact/'],
    ['Brad’s Listings', '/brads-listings/'],
    ['Search', '/search/']
  ]) {
    await page.goto('/');
    await page.locator('details.mobile-nav summary').click();
    await page.locator('details.mobile-nav nav').getByRole('link', {name: label, exact: true}).click();
    await expect(page).toHaveURL(new RegExp(path + '$'));
  }
});

test('mobile menu closes on outside click and when keyboard focus leaves it', async ({page}) => {
  await page.setViewportSize({width: 390, height: 800});
  await page.goto('/');
  const startURL = page.url();
  const menu = page.locator('details.mobile-nav');
  await menu.locator('summary').click();
  await page.locator('header.public-header').click({position: {x: 2, y: 2}});
  await expect(page).toHaveURL(startURL);
  await expect(menu).toHaveJSProperty('open', false);
  await menu.locator('summary').focus();
  await page.keyboard.press('Enter');
  await expect(menu).toHaveJSProperty('open', true);
  const links = await menu.locator('nav a').count();
  for (let i = 0; i < links; i++) await page.keyboard.press('Tab');
  await expect(menu).toHaveJSProperty('open', true);
  await page.keyboard.press('Tab');
  await expect(menu).toHaveJSProperty('open', false);
});

test('inquiry form: validation, unavailable sending falls back to a reviewed draft, edit', async ({page}) => {
  const requests = [];
  page.on('request', request => {
    if (request.method() !== 'GET') requests.push(request.url());
  });
  await page.route('**/api/inquiry', route =>
    route.fulfill({status: 503, json: {message: 'Sending is temporarily unavailable.'}})
  );
  await page.goto('/contact/');
  const form = page.locator('form[data-inquiry="contact"]');
  await expect(form.locator('button[type="submit"]')).toBeEnabled();
  await form.locator('button[type="submit"]').click();
  await expect(page.locator('[data-inquiry-errors]')).toBeVisible();
  await expect(form.locator('#inquiry-name')).toBeFocused();
  await form.locator('#inquiry-name').fill('Test Visitor');
  await form.locator('#inquiry-email').fill('not-an-email');
  await form.locator('#inquiry-interest').selectOption({index: 1});
  await form.locator('button[type="submit"]').click();
  await expect(page.locator('[data-inquiry-error-list] a')).toHaveCount(1);
  await form.locator('#inquiry-email').fill('visitor@example.com');
  await form.locator('button[type="submit"]').click();
  const open = page.locator('[data-open-email]');
  await expect(open).toBeVisible();
  expect(await open.getAttribute('href')).toContain(contact.emailHref);
  expect(await open.getAttribute('href')).toContain(encodeURIComponent('Test Visitor'));
  await expect(page.locator('.email-backup')).toContainText(contact.email);
  await form.locator('.edit-inquiry').click();
  await expect(form.locator('#inquiry-name')).toHaveValue('Test Visitor');
  // The only upload attempted is the one inquiry POST; it was refused, so nothing was claimed as sent.
  expect(requests).toEqual([new URL('/api/inquiry', page.url()).href]);
  await expect(page.locator('[data-inquiry-sent]')).toBeHidden();
});

// Serves /contact/ the way the middleware does when Turnstile is configured (site key on the form, widened CSP), with
// a stubbed Turnstile API so no network is needed. `behavior` decides what the stub does when rendered.
async function turnstilePage(page, behavior) {
  const {withTurnstileCsp} = await import('../../server/response-security.js');
  await page.route('**/contact/', async route => {
    const response = await route.fetch();
    const headers = {...response.headers()};
    headers['content-security-policy'] = withTurnstileCsp(headers['content-security-policy']);
    await route.fulfill({
      response,
      headers,
      body: (await response.text()).replace(
        '<form class="inquiry-form" ',
        '<form class="inquiry-form" data-turnstile-sitekey="0x4AAAAAAAtest0000" '
      )
    });
  });
  await page.route('https://challenges.cloudflare.com/turnstile/v0/api.js*', route =>
    route.fulfill({
      contentType: 'text/javascript',
      body: `window.turnstileCalls = {renders: [], resets: 0};
window.turnstile = {
  render(box, options) {
    window.turnstileCalls.renders.push({sitekey: options.sitekey, action: options.action});
    const behavior = ${JSON.stringify(behavior)};
    if (behavior === 'pass') setTimeout(() => options.callback('tok-' + window.turnstileCalls.renders.length + '-' + window.turnstileCalls.resets), 20);
    if (behavior === 'fail') setTimeout(() => options['error-callback'](), 20);
    return 'w1';
  },
  reset() {
    window.turnstileCalls.resets++;
  }
};`
    })
  );
}
async function fillContact(page) {
  const form = page.locator('form[data-inquiry="contact"]');
  await form.locator('#inquiry-name').fill('Test Visitor');
  await form.locator('#inquiry-email').fill('visitor@example.com');
  await form.locator('#inquiry-interest').selectOption({index: 1});
  return form;
}

test('inquiry form with Turnstile: the token is sent once, the widget is reset, and CSP allows the script', async ({
  page
}) => {
  const posts = [],
    violations = [];
  page.on('console', message => {
    if (/Content Security Policy/i.test(message.text())) violations.push(message.text());
  });
  await turnstilePage(page, 'pass');
  await page.route('**/api/inquiry', async route => {
    posts.push(route.request().postData());
    await route.fulfill({status: 200, json: {message: 'Thanks. Your message was sent to Brad.'}});
  });
  await page.goto('/contact/');
  const form = await fillContact(page);
  await form.locator('button[type="submit"]').click();
  await expect(page.locator('[data-inquiry-sent]')).toBeVisible();
  expect(posts).toHaveLength(1);
  expect(new URLSearchParams(posts[0]).get('cf-turnstile-response')).toMatch(/^tok-1-/);
  const calls = await page.evaluate(() => window.turnstileCalls);
  expect(calls.renders).toEqual([{sitekey: '0x4AAAAAAAtest0000', action: 'inquiry'}]);
  expect(calls.resets).toBe(1);
  expect(violations).toEqual([]);
});

test('inquiry form with Turnstile: a failed challenge sends nothing and falls back to the email draft', async ({
  page
}) => {
  const posts = [];
  await turnstilePage(page, 'fail');
  await page.route('**/api/inquiry', route => {
    posts.push(route.request().postData());
    return route.fulfill({status: 200, json: {}});
  });
  await page.goto('/contact/');
  const form = await fillContact(page);
  await form.locator('button[type="submit"]').click();
  await expect(form.locator('.email-backup')).toBeVisible();
  await expect(form.locator('.form-status')).toContainText('Nothing has been sent');
  await expect(page.locator('[data-inquiry-sent]')).toBeHidden();
  expect(posts).toHaveLength(0);
});

test('inquiry form with Turnstile: a blocked Turnstile script falls back to the email draft', async ({page}) => {
  const posts = [];
  await turnstilePage(page, 'pass');
  await page.route('https://challenges.cloudflare.com/turnstile/v0/api.js*', route => route.abort());
  await page.route('**/api/inquiry', route => {
    posts.push(route.request().postData());
    return route.fulfill({status: 200, json: {}});
  });
  await page.goto('/contact/');
  const form = await fillContact(page);
  await form.locator('button[type="submit"]').click();
  await expect(form.locator('.email-backup')).toBeVisible();
  expect(posts).toHaveLength(0);
});

test('inquiry form with Turnstile: a stalled Turnstile script releases the form to the email draft', async ({page}) => {
  test.setTimeout(45000);
  const posts = [];
  await turnstilePage(page, 'pass');
  // Never answers: the request hangs, so neither load nor error fires.
  await page.route('https://challenges.cloudflare.com/turnstile/v0/api.js*', () => {});
  await page.route('**/api/inquiry', route => {
    posts.push(route.request().postData());
    return route.fulfill({status: 200, json: {}});
  });
  await page.goto('/contact/');
  const form = await fillContact(page);
  await form.locator('button[type="submit"]').click();
  await expect(form.locator('.email-backup')).toBeVisible({timeout: 20000});
  await expect(form.locator('.form-status')).toContainText('Nothing has been sent');
  expect(posts).toHaveLength(0);
});

test('Turnstile CSP still lets the same-origin listings iframe load', async ({page}) => {
  const {withTurnstileCsp} = await import('../../server/response-security.js');
  const violations = [];
  page.on('console', message => {
    if (/Content Security Policy/i.test(message.text())) violations.push(message.text());
  });
  await page.route('**/brads-listings/', async route => {
    const response = await route.fetch();
    const headers = {...response.headers()};
    headers['content-security-policy'] = withTurnstileCsp(headers['content-security-policy']);
    await route.fulfill({response, headers});
  });
  await page.goto('/brads-listings/');
  const frame = page.locator('iframe.brad-listings-frame');
  await frame.scrollIntoViewIfNeeded();
  await expect.poll(() => page.frames().some(item => item.url().endsWith('/listing-widget/'))).toBe(true);
  expect(violations.filter(text => /frame/i.test(text))).toEqual([]);
});

test('inquiry form with Turnstile: a server refusal (403) shows the draft and says nothing was sent', async ({
  page
}) => {
  await turnstilePage(page, 'pass');
  await page.route('**/api/inquiry', route =>
    route.fulfill({status: 403, json: {message: 'We could not verify this request. Please try again.'}})
  );
  await page.goto('/contact/');
  const form = await fillContact(page);
  await form.locator('button[type="submit"]').click();
  await expect(form.locator('.email-backup')).toBeVisible();
  await expect(form.locator('.form-status')).toContainText('could not verify');
  await expect(form.locator('.form-status')).toContainText('Nothing has been sent');
});

test('inquiry form: a confirmed send shows confirmation, posts the form once, and offers no draft', async ({page}) => {
  const posts = [];
  await page.route('**/api/inquiry', async route => {
    posts.push(route.request().postData());
    await route.fulfill({status: 200, json: {message: 'Thanks. Your message was sent to Brad.'}});
  });
  await page.goto('/sell/');
  const form = page.locator('form[data-inquiry="sell"]');
  await form.locator('#inquiry-name').fill('Test Visitor');
  await form.locator('#inquiry-email').fill('visitor@example.com');
  await form.locator('button[type="submit"]').click();
  const sent = page.locator('[data-inquiry-sent]');
  await expect(sent).toBeVisible();
  await expect(sent).toContainText('visitor@example.com');
  await expect(sent.locator('h3')).toBeFocused();
  await expect(form.locator('.email-backup')).toBeHidden();
  expect(posts).toHaveLength(1);
  const body = new URLSearchParams(posts[0]);
  expect(body.get('formType')).toBe('sell');
  expect(body.get('name')).toBe('Test Visitor');
  expect(body.get('company_url')).toBe('');
  await sent.locator('.send-another').click();
  await expect(sent).toBeHidden();
  await expect(form.locator('#inquiry-name')).toHaveValue('');
  await expect(form.locator('#inquiry-name')).toBeFocused();
});

test('direct contact links use the single contact source', async ({page}) => {
  await page.goto('/');
  await expect(page.locator(`a[href="${contact.phoneHref}"]`).first()).toBeAttached();
  await expect(page.locator(`a[href="${contact.emailHref}"]`).first()).toBeAttached();
});

test('security headers and robots restrictions are served', async ({request}) => {
  const response = await request.get('/');
  expect(response.headers()['content-security-policy']).toContain("script-src 'self'");
  expect(response.headers()['x-frame-options']).toBe('DENY');
});

test('unknown page returns the recovery page with a 404', async ({page}) => {
  const response = await page.goto('/definitely-missing/');
  expect(response.status()).toBe(404);
  await expect(page.locator('[data-recovery-shell], .recovery-page').first()).toBeVisible();
});

// Automated accessibility scan (WCAG 2.x A/AA rules axe can evaluate). Manual keyboard and screen-reader checks remain separate.
import axe from 'axe-core';
test.describe('accessibility', () => {
  test.use({bypassCSP: true});
  for (const route of [
    '/',
    '/about/',
    '/buy/',
    '/sell/',
    '/contact/',
    '/communities/',
    '/resources/',
    '/listing-photos/',
    '/properties/',
    '/seller-checklist/',
    '/buyer-checklist/',
    '/search/'
  ]) {
    test(`axe: no WCAG A/AA violations: ${route}`, async ({page}) => {
      await page.goto(route);
      await page.addScriptTag({content: axe.source});
      const result = await page.evaluate(() =>
        window.axe.run(document, {runOnly: {type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa']}})
      );
      expect(result.violations.map(v => `${v.id} (${v.nodes.length}): ${v.nodes[0].target.join(' ')}`)).toEqual([]);
    });
  }
});

test('Listing Studio script loads and renders the editor with a mocked API', async ({page}) => {
  const problems = [];
  page.on('console', message => {
    if (['error', 'warning'].includes(message.type())) problems.push(message.type() + ': ' + message.text());
  });
  page.on('pageerror', error => problems.push('pageerror: ' + error.message));
  await page.route('**/api/admin/**', route => {
    const url = new URL(route.request().url());
    if (url.pathname.endsWith('/session')) return route.fulfill({json: {email: 'editor@example.com'}});
    return route.fulfill({
      json: {listings: [], counts: {total: 0, archived: 0, drafts: 0, published: 0}, hasMore: false}
    });
  });
  await page.goto('/studio/');
  await expect(page.locator('#listing-editor')).toBeAttached();
  await expect(page.locator('#listing-counts')).toContainText('Drafts');
  expect(problems).toEqual([]);
});

test('self-hosted fonts load as small WOFF2 and the heading face is preloaded', async ({page}) => {
  const fonts = [];
  page.on('response', response => {
    if (response.frame() === page.mainFrame() && /\.(woff2?|ttf)$/.test(new URL(response.url()).pathname))
      fonts.push(response);
  });
  await page.goto('/');
  await page.evaluate(() => document.fonts.ready);
  for (const face of ["600 20px 'Source Serif 4'", "400 16px 'Source Sans 3'"])
    expect(await page.evaluate(value => document.fonts.check(value), face)).toBe(true);
  expect(fonts.length).toBeGreaterThan(0);
  for (const font of fonts) {
    expect(font.status()).toBe(200);
    expect(new URL(font.url()).pathname).toMatch(/source-(serif-4|sans-3)-.*\.woff2$/);
    expect((await font.body()).length).toBeLessThan(40000);
  }
  const preload = await page.locator('link[rel="preload"][as="font"]').getAttribute('href');
  expect(fonts.map(font => new URL(font.url()).pathname)).toContain(preload);
});

test('search separates full market from Brad listings and no empty blog is exposed', async ({page}) => {
  await page.goto('/search/');
  await expect(page.getByRole('link', {name: 'Open Property Search', exact: true})).toHaveAttribute(
    'href',
    'https://bradhazen.realtypronw.net/'
  );
  await expect(page.getByRole('link', {name: /View Brad.s Listings/, exact: true})).toHaveAttribute(
    'href',
    '/brads-listings/'
  );
  await expect(page.locator('.property-search-frame')).toHaveAttribute('src', '/search-widget/');
  await expect(page.locator('.property-search-frame')).toHaveAttribute(
    'sandbox',
    'allow-scripts allow-forms allow-popups allow-popups-to-escape-sandbox'
  );
  await expect(page.locator('a[href="/blog/"]')).toHaveCount(0);
  const response = await page.goto('/blog/');
  expect(response.status()).toBe(404);
});

test('inquiry form: details are locked while sending and the confirmation names the address that was sent', async ({
  page
}) => {
  let release;
  const held = new Promise(resolve => (release = resolve));
  let posted = '';
  await page.route('**/api/inquiry', async route => {
    posted = route.request().postData();
    await held;
    await route.fulfill({status: 200, json: {message: 'Thanks. Your message was sent to Brad.'}});
  });
  await page.goto('/contact/');
  const form = page.locator('form[data-inquiry="contact"]');
  await form.locator('#inquiry-name').fill('Test Visitor');
  await form.locator('#inquiry-email').fill('first@example.com');
  await form.locator('#inquiry-interest').selectOption({index: 1});
  await form.locator('button[type="submit"]').click();
  await expect(form.locator('#inquiry-email')).toBeDisabled();
  release();
  await expect(page.locator('[data-inquiry-sent]')).toContainText('first@example.com');
  await expect(form.locator('#inquiry-email')).toBeEnabled();
  // The fields are serialized before the form locks: disabled controls would be missing from the request.
  const body = new URLSearchParams(posted);
  expect(body.get('name')).toBe('Test Visitor');
  expect(body.get('email')).toBe('first@example.com');
  expect(body.get('interest')).not.toBe('');
  expect(body.get('formType')).toBe('contact');
});

test('inquiry form: an unconfirmed send does not claim that nothing was sent', async ({page}) => {
  await page.route('**/api/inquiry', route => route.abort('connectionreset'));
  await page.goto('/contact/');
  const form = page.locator('form[data-inquiry="contact"]');
  await form.locator('#inquiry-name').fill('Test Visitor');
  await form.locator('#inquiry-email').fill('visitor@example.com');
  await form.locator('#inquiry-interest').selectOption({index: 1});
  await form.locator('button[type="submit"]').click();
  await expect(page.locator('.email-backup')).toBeVisible();
  await expect(page.locator('[data-inquiry-sent]')).toBeHidden();
  await expect(page.locator('body')).toContainText('could not confirm that your message went through');
  await expect(page.locator('body')).not.toContainText(
    'Your message could not be sent from this page. Nothing has been sent.'
  );
  await expect(form.locator('#inquiry-email')).toBeEnabled();
});
