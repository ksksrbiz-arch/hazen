import {editor, ConfigError} from '../../../server/auth.js';
import {exportNewsletter} from '../../../server/newsletter.js';
export async function onRequest({request, env}) {
  const headers = {'Cache-Control': 'private, no-store', 'X-Robots-Tag': 'noindex'};
  try {
    await editor(request, env);
  } catch (error) {
    return new Response('Editor access required', {status: error instanceof ConfigError ? 503 : 401, headers});
  }
  if (request.method !== 'GET') return new Response(null, {status: 405, headers: {...headers, Allow: 'GET'}});
  if (!env.NEWSLETTER_DB) return new Response('Newsletter unavailable', {status: 503, headers});
  return exportNewsletter(env.NEWSLETTER_DB, new URL(request.url).origin);
}
