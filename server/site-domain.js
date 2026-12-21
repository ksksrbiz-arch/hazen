export const siteOrigin = 'https://bradhazen.com';

// Legacy manual listings remain available, but the Ylopo gallery is the public listing destination.
export function publicSearchPath(pathname) {
  return (
    pathname.replace(/\/$/, '') !== '/newsletter/unsubscribe' &&
    !/^\/(?:studio|api|media|agent-login|search-widget|listing-widget|properties|testimonials)(?:\/|$)/.test(pathname)
  );
}

export async function domainResponse(request, response) {
  const url = new URL(request.url);
  const production = url.origin === siteOrigin;
  const headers = new Headers(response.headers);
  const html = headers.get('Content-Type')?.includes('text/html');
  const indexable = production && response.status === 200 && html && publicSearchPath(url.pathname);
  headers.set('X-Robots-Tag', indexable ? 'index, follow' : 'noindex, nofollow');
  const result = new Response(response.body, {status: response.status, statusText: response.statusText, headers});
  if (!indexable) return result;
  return new HTMLRewriter()
    .on('meta[name="robots"]', {
      element(el) {
        el.setAttribute('content', 'index,follow,max-image-preview:large');
      }
    })
    .on('[data-newsletter-preview]', {
      element(el) {
        el.remove();
      }
    })
    .on('.preview-note', {
      element(el) {
        el.setInnerContent(
          'Inquiry forms send your message to Brad; if sending is unavailable you get an email draft to send yourself.'
        );
      }
    })
    .transform(result);
}
