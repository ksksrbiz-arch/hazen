// Cloudflare Turnstile spam check for the inquiry form.
// Enforced only when BOTH the secret and the public site key exist, so the variables that put the widget on the page
// are the same ones that turn verification on (never a widget without a check, or a check without a widget).
const siteverify = 'https://challenges.cloudflare.com/turnstile/v0/siteverify';
export const turnstileAction = 'inquiry';
export const turnstileField = 'cf-turnstile-response';
export const turnstileOrigin = 'https://challenges.cloudflare.com';
// Site keys are public and look like 0x4AAAAAAA…; anything else is ignored rather than written into a page.
export const siteKeyPattern = /^[0-9A-Za-z_-]{8,80}$/;

export function turnstileConfig(env) {
  const secret = String(env?.TURNSTILE_SECRET ?? '').trim(),
    siteKey = String(env?.TURNSTILE_SITE_KEY ?? '').trim();
  return secret && siteKeyPattern.test(siteKey) ? {secret, siteKey} : null;
}

// True only for a token Cloudflare confirms for this form (action) on this site (hostname). Any failure, including
// Cloudflare being unreachable, is a "no": the visitor then gets the email-draft fallback and no lead is lost.
export async function verifyTurnstile(config, {token, ip, hostname}, fetcher = fetch) {
  if (typeof token !== 'string' || !token || token.length > 2048) return false;
  try {
    const body = new URLSearchParams({secret: config.secret, response: token});
    if (ip) body.set('remoteip', ip);
    const response = await fetcher(siteverify, {method: 'POST', body, signal: AbortSignal.timeout(8000)});
    if (!response.ok) return false;
    const result = await response.json();
    return result?.success === true && result.action === turnstileAction && result.hostname === hostname;
  } catch {
    return false;
  }
}

// Puts the public site key on the inquiry form(s) of an HTML page at request time, so enabling Turnstile needs only the two
// variables and a redeploy (no build step). Pages without the form pass through untouched.
const formMarker = '<form class="inquiry-form" ';
export async function withSiteKey(response, siteKey) {
  if (!response.headers.get('content-type')?.includes('text/html') || response.status !== 200) return response;
  const html = await response.text();
  const headers = new Headers(response.headers);
  headers.delete('content-length');
  headers.delete('etag');
  return new Response(
    html.includes(formMarker)
      ? html.replaceAll(formMarker, formMarker + 'data-turnstile-sitekey="' + siteKey + '" ')
      : html,
    {status: response.status, statusText: response.statusText, headers}
  );
}
