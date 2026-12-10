import {contact} from '../src/contact.js';
export const newsletterPage = {
  slug: 'newsletter',
  title: 'Brad’s Clark County field notes',
  intro: 'Occasional emails from Brad Hazen about local homes, land and fishing in Southwest Washington.',
  sections: []
};
export const unsubscribePage = {
  slug: 'newsletter/unsubscribe',
  title: 'Unsubscribe from Brad’s field notes',
  intro: 'Manage your newsletter subscription.',
  sections: []
};
const invitations = {
  home: [
    'Get my next field note',
    'I write about the things I’d point out in person, from a shop entrance on acreage to a day on the Columbia. Get the next note in your inbox.'
  ],
  fishing: [
    'Get my next note from the water',
    'If you came for the fishing, I write about the river and the coast in my Clark County newsletter, alongside notes on homes and land.'
  ],
  homeowner: [
    'Take the next property walk with me',
    'I write about the things that are easy to miss on a first walk. Get my next Clark County field note on homes, land and the occasional fishing trip.'
  ],
  community: [
    'Get to know the area with me',
    'Get occasional emails about Clark County places, what to look for in a home here and where I like to fish.'
  ],
  guides: [
    'Get the next guide from Brad',
    'When I have a new local guide or a field note on homes, land or fishing, you can get it by email.'
  ]
};
export function newsletterSource(page) {
  if (!page.slug || page.slug === 'newsletter') return 'home';
  if (page.slug.startsWith('fishing-with-brad')) return 'fishing';
  if (page.slug.startsWith('communities/')) return 'community';
  if (page.guide) return 'homeowner';
  if (page.slug === 'resources' || page.slug === 'about') return 'guides';
  return null;
}
export function signup(source, standalone = false) {
  const [title, intro] = invitations[source];
  const heading = standalone ? 'h1' : 'h2';
  return `<section class="newsletter" id="field-notes" aria-labelledby="notes-heading"><div><p class="newsletter-label">Brad’s Clark County field notes</p><${heading} id="notes-heading">${title}</${heading}><p>${intro}</p></div>
  <div><form action="/api/newsletter/join" method="post" data-newsletter="join"><input type="hidden" name="source" value="${source}"><input type="hidden" name="consent" value="field-notes-v1"><label for="notes-email">Email address</label><div class="newsletter-input"><input id="notes-email" name="email" type="email" autocomplete="email" required maxlength="254"><button type="submit">Email me Brad’s notes</button></div><label hidden>Leave blank<input type="text" name="company_url" autocomplete="off" tabindex="-1"></label><p class="newsletter-fine">By signing up, you agree to receive Brad’s newsletter. Unsubscribe anytime. <a href="/privacy/">Privacy</a></p><p data-newsletter-preview class="newsletter-fine">Preview signups go to a separate test list.</p></form><p class="newsletter-status" role="status" aria-live="polite" tabindex="-1"></p></div></section>`;
}
export function leaveNewsletter() {
  return `<section class="newsletter newsletter-alone"><div><p class="newsletter-label">Brad’s Clark County field notes</p><h1>Unsubscribe from Brad’s notes</h1><p>Use the button below to stop newsletter emails to the address associated with your link.</p></div><div><form data-newsletter="leave" hidden><button>Unsubscribe me</button></form><p class="newsletter-status" role="status" tabindex="-1"></p><p class="newsletter-fine">You can also email <a href="${contact.emailHref}">${contact.email}</a> to be removed.</p></div></section>`;
}
