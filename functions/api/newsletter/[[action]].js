import {newsletterRequest} from '../../../server/newsletter.js';
export function onRequest(context) {
  const action = new URL(context.request.url).pathname.replace(/\/$/, '').split('/').pop();
  if (!['join', 'leave'].includes(action)) return new Response('Not found', {status: 404});
  return newsletterRequest(context, action);
}
