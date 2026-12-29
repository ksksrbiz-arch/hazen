import {communitySpotlight, regionalImage, localPhotos} from './community-photos.mjs';
import {closingOffer, closingOfferTitle} from '../src/closing-offer.js';
import {bradPhoto} from './brad-photos.mjs';
import {brokerageMark, experienceHighlights, licenseLookup, listingSourceNote} from './broker-sources.mjs';
import {homeownerPage} from './homeowner-guide.mjs';
import {serviceBody} from './service-pages.mjs';
import {signup, newsletterPage, unsubscribePage, newsletterSource, leaveNewsletter} from './newsletter.mjs';
import {aboutStory} from './about.mjs';
import {publicSearchPath} from '../server/site-domain.js';
import {communityGuides} from './community-guides.mjs';
import {googleProfileUrl, pageSeo, structuredData} from './seo.mjs';
import {fishingGuidePages, fishingHomeSection, fishingPage, fishingPhoto} from './fishing.mjs';
import {editorialGuide} from './guide-article.mjs';
import {galleryMarkup} from '../server/ylopo-gallery.js';
import {publishedPosts, blogPages, latestNotes} from './blog.mjs';
import {searchPage} from './property-search.mjs';
import {contact as agentContact} from '../src/contact.js';
import {securityHeaders} from '../server/response-security.js';
import {publicRecoveryContent} from '../server/public-recovery.js';
import {readFile, mkdir, writeFile, rm, readdir} from 'node:fs/promises';
import {fileURLToPath} from 'node:url';
import path from 'node:path';
import {createHash} from 'node:crypto';
import {getCollections, propertyCards, propertyDetail, reviewCards} from './collections.mjs';
import {photoGuide} from './photo-guide.mjs';
import {sellerWorksheet, prompts as sellerPrompts} from './seller-worksheet.mjs';
import {sellerChecklist} from './seller-marketing.mjs';
import {sellerPdf, buyerPdf} from '../src/seller-pdf.js';
import {build as bundle} from 'esbuild';
import {buyerWorksheetPage, buyerWorksheet, buyerChecklistText, buyerGroups} from './buyer-worksheet.mjs';
import {studioPage} from './studio-page.mjs';
import {agentLogin} from './agent-login.mjs';
import {studioGuide, studioGuideText} from './studio-guide.mjs';
import {inquiry} from './inquiry.mjs';
import {communityCompare} from './community-compare.mjs';
import {resourcesPage, resourceHub, relatedResources, resourceOverview} from './resources.mjs';
import {
  sellerHomepage,
  sellerMarketingPage,
  sellerChecklistText,
  sellerConversationChoices
} from './seller-marketing.mjs';
const root = fileURLToPath(new URL('../', import.meta.url));
const content = JSON.parse(await readFile(path.join(root, 'src/content.json'), 'utf8'));
const communityPhotos = JSON.parse(await readFile(path.join(root, 'src/community-photos.json'), 'utf8'));
const photoCredit = photo =>
  '<a href="' +
  e(photo.source) +
  '" target="_blank" rel="noopener">' +
  e(photo.caption) +
  '</a> · ' +
  e(photo.author) +
  ' · <a href="' +
  e(photo.licenseUrl) +
  '" target="_blank" rel="noopener">' +
  e(photo.license) +
  '</a>' +
  (photo.date ? ' · ' + e(photo.date.slice(0, 10)) : '') +
  ' · Resized; display crop.';
for (const community of content.communities) {
  community.photo = communityPhotos[community.slug.split('/')[1]];
  community.sections = communityGuides[community.slug.split('/')[1]];
  community.reviewedOn = '2026-10-29';
  community.intro = `Explore ${community.title}, Washington, through local places and the practical questions that matter when comparing homes or land.`;
  community.sources = [
    ...new Map(community.sections.filter(section => section[2]).map(([title, , url]) => [url, [title, url]])).values()
  ];
  community.faqs = [
    [
      `How do I find current properties in ${community.title}?`,
      `Open Property Search and enter ${community.title} on Brad’s Realty Pro search site. Review the map and individual listing details; this guide does not describe current inventory.`
    ],
    [
      'How do I check school assignments and services?',
      'Confirm school assignment with the district and service availability with the relevant providers using the exact property address. Community names and mailing addresses are not a substitute for those checks.'
    ]
  ];
}
const {properties, testimonials} = getCollections(content);
const posts = publishedPosts(JSON.parse(await readFile(path.join(root, 'src/posts.json'), 'utf8')));
const e = s =>
  String(s).replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'})[c]);
const button = (href, text) => `<a class="button" href="${href}">${text}</a>`;
const navigation = [
  ['buy', 'Buy'],
  ['sell', 'Sell'],
  ['communities', 'Communities'],
  ['search', 'Search'],
  ['brads-listings', 'Brad’s Listings'],
  ...(posts.length ? [['blog', 'Notes']] : []),
  ...(testimonials.length ? [['testimonials', 'Testimonials']] : []),
  ['resources', 'Guides & Tools'],
  [fishingPage.slug, fishingPage.title],
  ['about', 'Meet Brad'],
  ['contact', 'Contact Us']
];
const header = current =>
  `<a class="skip" href="#main">Skip to content</a><header class="public-header"><div class="brand-pair"><a class="identity" href="/"><span class="agent-name">Brad Hazen</span><span class="brokerage">Real Estate Broker</span></a>${brokerageMark}</div><details class="mobile-nav"><summary aria-controls="mobile-menu"><span class="menu-closed-label">Menu</span><span class="menu-open-label">Close menu</span><span class="menu-chevron" aria-hidden="true"></span></summary><nav id="mobile-menu" aria-label="Mobile navigation"><a href="/" ${current === '' ? 'aria-current="page"' : ''}>Home</a>${navigation.map(([slug, label]) => `<a href="/${slug}/" ${current === slug ? 'aria-current="page"' : current.startsWith(slug + '/') || (slug === 'buy' && current === 'buyer-checklist') || (slug === 'sell' && ['listing-marketing', 'listing-photos', 'seller-checklist'].includes(current)) ? 'aria-current="location"' : ''}>${label}</a>`).join('')}<a class="mobile-menu-contact" href="${agentContact.phoneHref}">Call Brad · ${agentContact.phone}</a></nav></details><nav class="desktop-nav" aria-label="Main navigation">${navigation.map(([slug, label]) => `<a href="/${slug}/" ${current === slug ? 'aria-current="page"' : current.startsWith(slug + '/') || (slug === 'buy' && current === 'buyer-checklist') || (slug === 'sell' && ['listing-marketing', 'listing-photos', 'seller-checklist'].includes(current)) ? 'aria-current="location"' : ''}>${label}</a>`).join('')}</nav></header>`;
const contactLinks = `<a href="${agentContact.phoneHref}">${agentContact.phone}</a><a href="${agentContact.emailHref}">${agentContact.email}</a>`;
const areas = ['Vancouver', 'Ridgefield', 'Camas', 'Battle Ground', 'Brush Prairie', 'Washougal'];
const areaGrid = `<div class="area-grid">${areas
  .map(name => {
    const slug = name.toLowerCase().replaceAll(' ', '-'),
      photo = communityPhotos[slug];
    return `<a class="area-card" href="/communities/${slug}/" aria-label="${name} community guide">${regionalImage(photo, {sizes: '(max-width: 620px) 45vw, 360px'})}<span>${name}<b aria-hidden="true">→</b></span></a>`;
  })
  .join(
    ''
  )}</div><details class="community-photo-credits"><summary>Local photography &amp; credits</summary><p>Real places in and around each community. Photographs show the dates credited, not current property listings. Adapted photographs retain their source licenses.</p>${Object.values(
  communityPhotos
)
  .map(photo => `<p>${photoCredit(photo)}</p>`)
  .join('')}</details>`;
const tripOffer = `<aside class="trip-offer" aria-label="Closing offer"><figure class="trip-offer-photo"><img src="/assets/brad-boat-salmon.webp" width="900" height="1200" alt="Brad aboard a fishing boat holding up two salmon" loading="lazy" decoding="async"></figure><div class="trip-offer-copy"><p class="trip-offer-text">${e(closingOffer)}</p><a class="trip-offer-link" href="/contact/#inquiry">Ask about the trip <span aria-hidden="true">→</span></a></div></aside>`;
const contact = `<section class="contact-banner"><div><h2>Still Have Questions?</h2><p>Talk with Brad about buying, selling, or planning your next move.</p>${button('/contact/', 'Contact Brad')}</div></section>`;
const footer = `<footer><div class="footer-grid"><div><h3>Brad Hazen</h3><p>Real Estate Broker</p>${brokerageMark}<div class="contact-links">${contactLinks}</div></div><div class="footer-destinations"><h3>Popular Pages</h3>${navigation.map(([slug, label]) => `<a href="/${slug}/">${label}</a>`).join('')}</div><div><h3>Your Next Move</h3><a href="/resources/">Guides and Preparation Tools →</a><p>Personal guidance for your buying and selling decisions.</p>${button('/home-valuation/', 'Home Assessment')}<a class="footer-credentials" href="/about/#broker-details">Brokerage &amp; license lookup <span aria-hidden="true">→</span></a><a class="footer-credentials" href="${googleProfileUrl}" target="_blank" rel="noopener">Brad on Google <span aria-hidden="true">→</span></a></div></div><div class="footer-bottom"><span>© ${new Date().getFullYear()} Brad Hazen · Realty Pro, Inc.</span><div class="footer-account-links"><a href="/newsletter/">Brad’s newsletter</a><a href="/privacy/">Privacy</a><button class="analytics-settings" data-analytics-settings hidden>Cookie choices</button><a href="/agent-login/">Agent Sign In</a><a class="builder-credit" href="https://1commercesolutions.com" target="_blank" rel="noopener noreferrer" aria-label="Built by 1commerce (opens in a new tab)"><span>Built by</span> <strong>1commerce</strong><span aria-hidden="true">↗</span></a></div></div><p class="footer-offer">${e(closingOffer)}</p><p class="preview-note">Inquiry forms send your message to Brad; if sending is unavailable you get an email draft to send yourself.</p><p class="imagery-note">Photos of Brad, his boat and his home are his own. Community and scenic photographs come from public-domain and openly licensed sources and do not show Brad’s listings.</p></footer>`;
const mobileContact = `<nav class="mobile-contact" aria-label="Quick contact"><a href="${agentContact.phoneHref}">Call Brad</a><a href="/contact/#inquiry">Start an Inquiry</a></nav>`;
const agentPortrait = (
  sizes = '(max-width:600px) calc(100vw - 40px), (max-width:1000px) 250px, 300px',
  loading = 'lazy'
) =>
  `<img class="agent-portrait" src="/assets/brad-hazen-portrait-400.webp" srcset="/assets/brad-hazen-portrait-400.webp 400w, /assets/brad-hazen-portrait-800.webp 800w" sizes="${sizes}" alt="Brad Hazen, Real Estate Broker with Realty Pro, Inc." width="800" height="800" loading="${loading}" decoding="async">`;
const breadcrumbs = page =>
  `<nav class="breadcrumbs" aria-label="Breadcrumb"><a href="/">Home</a><span aria-hidden="true">/</span>${page.slug.startsWith('properties/') ? '<a href="/brads-listings/">Brad’s Listings</a><span aria-hidden="true">/</span>' : ''}${page.slug.startsWith('communities/') ? '<a href="/communities/">Communities</a><span aria-hidden="true">/</span>' : ''}${page.slug.startsWith('fishing-with-brad/') ? '<a href="/fishing-with-brad/">Fishing With Brad</a><span aria-hidden="true">/</span>' : ''}${page.slug.startsWith('resources/') ? '<a href="/resources/">Guides &amp; Tools</a><span aria-hidden="true">/</span>' : ''}${page.slug.startsWith('blog/') ? '<a href="/blog/">Real estate notes</a><span aria-hidden="true">/</span>' : ''}<span aria-current="page">${e(page.title)}</span></nav>`;
const faqs = page =>
  page.faqs?.length
    ? `<section class="faq-section" aria-labelledby="faq-heading"><div class="faq-heading-row"><div><p class="eyebrow">Good to know</p><h2 id="faq-heading" tabindex="-1">Common questions</h2></div><button type="button" data-toggle-faq hidden aria-controls="faq-answers">Show All Answers</button></div><p class="faq-intro">A few useful starting points. Talk with Brad about the details of your move.</p><div id="faq-answers">${page.faqs.map(([question, answer]) => `<details><summary><span class="faq-question">${e(question)}</span><span class="faq-indicator" aria-hidden="true"></span></summary><p>${e(answer)}</p></details>`).join('')}</div></section>`
    : '';
const communityLinks = page =>
  page.slug.startsWith('communities/')
    ? `<nav class="related-communities" aria-label="Other communities"><h2>Keep exploring</h2><div>${content.communities
        .filter(item => item.slug !== page.slug)
        .map(item => `<a href="/${item.slug}/">${e(item.title)} <span aria-hidden="true">↗</span></a>`)
        .join('')}</div></nav>`
    : '';
const pageSections = page =>
  page.sections.length
    ? `<div class="reading-sections">${page.sections.map(([title, text, source], i) => `<article class="content-section" id="guide-section-${i + 1}"><h2>${e(title)}</h2><p>${e(text)}</p>${page.slug === 'communities/battle-ground' && i === page.sections.length - 1 ? bradPhoto('battle-ground-home') : ''}${source ? `<p class="guide-citation"><a href="${e(source)}" target="_blank" rel="noopener noreferrer">Official source for this section ↗</a></p>` : ''}</article>`).join('')}</div>`
    : '';
const pageLinks = page =>
  page.slug === 'listing-marketing'
    ? '<nav class="page-sections" aria-label="On this page"><span>On this page</span><a href="#marketing-plan">The approach</a><a href="#showcase">Property presentation</a><a href="#seller-ready">Seller checklist</a><a href="#inquiry">Talk with Brad</a></nav>'
    : page.slug.startsWith('communities/')
      ? `<div class="page-actions community-actions"><a class="button" href="/contact/?community=${e(page.slug.split('/')[1])}#inquiry">Talk About This Community</a><a href="/communities/">View All Communities</a></div>`
      : '';
const featuredSection = `<section class="section featured-listings" id="brad-mls-listings" aria-labelledby="home-listings-heading"><div class="home-section-heading"><div><h2 id="home-listings-heading">Brad’s listings</h2></div><a href="/brads-listings/">View All Brad’s Listings <span aria-hidden="true">→</span></a></div>${galleryMarkup}${listingSourceNote}</section>`;
const outdoorPhotoCredit = `<a class="outdoor-photo-credit" href="${fishingPhoto.source}">Columbia River sunrise · ${fishingPhoto.author}</a>`;
const homeActions = [
  {
    href: '/buy/',
    title: 'Buy a home',
    detail: 'Find a place that fits your daily drive, your land and your plans.',
    image: 'community-camas-640.webp',
    alt: 'A tree-lined street in downtown Camas'
  },
  {
    href: '/sell/',
    title: 'Sell your property',
    detail: 'Decide what to show, what to fix and what to leave for the next owner.',
    image: 'brad-battle-ground-home.webp',
    alt: 'The home Brad built in Battle Ground',
    note: 'Brad’s own home, not a current listing'
  },
  {
    href: '/home-valuation/',
    title: 'Find your home’s value',
    detail: 'Ask Brad for a personal property assessment.',
    image: 'local-lacamas-trail-640.webp',
    alt: 'A walker on a footbridge along the Lacamas Lake trail'
  }
];
const home = `<section class="hero outdoor-hero">
  <picture class="hero-image"><source media="(max-width: 600px)" srcset="/assets/columbia-sunrise-mobile.webp"><img src="/assets/${fishingPhoto.file}" alt="" width="1700" height="1000" fetchpriority="high" decoding="async"></picture>
  <div class="hero-content">
    <h1>Find your home.<br><em>Live your adventure.</em></h1>
    <p class="outdoor-hero-intro">Explore homes, acreage and the waters I fish in Southwest Washington and across the Pacific Northwest.</p>
    <div class="hero-offer"><p class="hero-offer-title">${e(closingOfferTitle)}</p><p class="hero-offer-text">${e(closingOffer)}</p><a class="hero-offer-link" href="/contact/#inquiry">Ask about the trip <span aria-hidden="true">→</span></a></div>
    <div class="outdoor-hero-actions">
      <a class="outdoor-hero-primary" href="/search/">Search Properties <span aria-hidden="true">→</span></a>
      <a class="outdoor-hero-secondary" href="#fishing-guides">Explore Fishing Guides <span aria-hidden="true">↓</span></a>
    </div>
  </div>${outdoorPhotoCredit}
</section>
<nav class="home-paths home-wrap" aria-label="Real estate services">
  ${homeActions
    .map(
      ({href, title, detail, image, alt, note}) =>
        `<a href="${href}"><img src="/assets/${image}" alt="${alt}" width="640" height="427" decoding="async"><div><strong>${title}</strong><span>${detail}</span>${note ? `<small>${note}</small>` : ''}</div></a>`
    )
    .join('')}
</nav>
<section class="home-agent" aria-labelledby="home-agent-heading">
  <div class="home-agent-card">${agentPortrait('(max-width: 460px) 85vw, (max-width: 760px) 420px, (max-width: 1300px) 38vw, 465px')}
    <div class="home-agent-copy">
      <h2 id="home-agent-heading">Brad Hazen</h2>
      ${experienceHighlights}
      <p>When we tour acreage, I’ll help you look at the usable ground, access and utility records with your plans in mind. If you’re selling, we can document the improvements buyers will ask about before the home goes on the market.</p>
      <div class="home-agent-actions">${button('/about/', 'Get to Know Brad')}<a href="/contact/#inquiry">Connect With Brad <span aria-hidden="true">→</span></a></div>
    </div>
  </div>
</section>
${tripOffer}
${fishingHomeSection}
${featuredSection}
${sellerHomepage()}
<section class="section areas" aria-labelledby="home-areas-heading">
  <div class="home-section-heading">
    <div><h2 id="home-areas-heading">Explore local communities</h2></div>
    <a href="/communities/">All Community Guides <span aria-hidden="true">→</span></a>
  </div>
  ${areaGrid}
  <p class="home-paths-credit">Home value photo: ${photoCredit(localPhotos.lacamas)}</p>
</section>
${latestNotes(posts)}
${resourceOverview()}
<section class="home-reach home-wrap" aria-labelledby="home-reach-title">
  <div><h2 id="home-reach-title">Talk with Brad</h2><p>Have a property in mind? Bring the address or listing link.</p></div>
  <div class="home-reach-actions"><a class="button" href="/contact/#inquiry">Ask about a property</a><a href="${agentContact.phoneHref}">${agentContact.phone}</a></div>
</section>`;
await rm(path.join(root, 'dist'), {recursive: true, force: true});
await mkdir(path.join(root, 'dist/assets'), {recursive: true});
const assetMap = new Map();
for (const name of await readdir(path.join(root, 'src/assets'))) {
  const bytes = await readFile(path.join(root, 'src/assets', name));
  const hash = createHash('sha256').update(bytes).digest('hex').slice(0, 12);
  const target = hash + '-' + name;
  assetMap.set('/assets/' + name, '/assets/' + target);
  await writeFile(path.join(root, 'dist/assets', target), bytes);
}
const fingerprint = text => [...assetMap].reduce((result, [from, to]) => result.replaceAll(from, to), text);
const css = fingerprint(
  (await readFile(path.join(root, 'src/styles.css'), 'utf8')) +
    '\n' +
    (await readFile(path.join(root, 'src/resources.css'), 'utf8')) +
    '\n' +
    (await readFile(path.join(root, 'src/typography.css'), 'utf8')) +
    '\n' +
    (await readFile(path.join(root, 'src/listings.css'), 'utf8')) +
    '\n' +
    (await readFile(path.join(root, 'src/polish.css'), 'utf8')) +
    '\n' +
    (await readFile(path.join(root, 'src/editorial.css'), 'utf8')) +
    '\n' +
    (await readFile(path.join(root, 'src/fishing.css'), 'utf8')) +
    '\n' +
    (await readFile(path.join(root, 'src/field-guide.css'), 'utf8')) +
    '\n' +
    (await readFile(path.join(root, 'src/home.css'), 'utf8')) +
    '\n' +
    (await readFile(path.join(root, 'src/about.css'), 'utf8')) +
    '\n' +
    (await readFile(path.join(root, 'src/motion.css'), 'utf8')) +
    '\n' +
    (await readFile(path.join(root, 'src/service-pages.css'), 'utf8')) +
    '\n' +
    (await readFile(path.join(root, 'src/refresh.css'), 'utf8'))
);
const cssName = 'styles.' + createHash('sha256').update(css).digest('hex').slice(0, 12) + '.css';
await writeFile(path.join(root, 'dist', cssName), css);
const inquiryModel = (await readFile(path.join(root, 'src/inquiry-model.js'), 'utf8')).replaceAll('export ', '');
const inquiryCommunities = Object.fromEntries(content.communities.map(page => [page.slug.split('/')[1], page.title]));
const stripModule = source => source.replace(/^import .*$/gm, '').replaceAll('export ', '');
const contactModel = stripModule(await readFile(path.join(root, 'src/contact.js'), 'utf8'));
const worksheetModel = stripModule(await readFile(path.join(root, 'src/worksheet-model.js'), 'utf8'));
const pdfBundle = await bundle({
  entryPoints: [path.join(root, 'src/seller-pdf.js')],
  bundle: true,
  format: 'esm',
  platform: 'browser',
  minify: true,
  write: false,
  external: ['canvg', 'html2canvas', 'dompurify']
});
const pdfCode = pdfBundle.outputFiles[0].contents;
const pdfModuleName = 'seller-pdf.' + createHash('sha256').update(pdfCode).digest('hex').slice(0, 12) + '.js';
await writeFile(path.join(root, 'dist/assets', pdfModuleName), pdfCode);
const js =
  contactModel +
  '\n' +
  worksheetModel +
  '\n' +
  'const inquiryCommunities=' +
  JSON.stringify(inquiryCommunities) +
  ';\n' +
  inquiryModel +
  '\n' +
  (await readFile(path.join(root, 'src/analytics.js'), 'utf8')) +
  '\n' +
  (await readFile(path.join(root, 'src/newsletter.js'), 'utf8')) +
  '\n' +
  (await readFile(path.join(root, 'src/site.js'), 'utf8')).replace('/assets/seller-pdf.js', '/assets/' + pdfModuleName);
const jsName = 'site.' + createHash('sha256').update(js).digest('hex').slice(0, 12) + '.js';
await writeFile(path.join(root, 'dist', jsName), js);
await writeFile(
  path.join(root, 'dist/favicon.svg'),
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="10" fill="#182b40"/><text x="32" y="42" text-anchor="middle" font-family="Arial,sans-serif" font-weight="bold" font-size="30" fill="#e3b957">BH</text></svg>'
);
const pages = [
  ...content.pages,
  resourcesPage,
  homeownerPage,
  newsletterPage,
  unsubscribePage,
  fishingPage,
  ...fishingGuidePages,
  searchPage,
  {
    slug: 'search-widget',
    title: 'Property search',
    intro: 'Open Brad’s full property search.',
    sections: [],
    customBody: '<a href="https://bradhazen.realtypronw.net/">Open full search</a>'
  },
  {
    slug: 'listing-widget',
    title: 'Brad’s property listings',
    intro: 'Open Brad’s Realty Pro search site to view current property details.',
    sections: [],
    customBody: '<a href="https://bradhazen.realtypronw.net/" target="_blank" rel="noopener">Open Property Search</a>'
  },
  {
    slug: 'brads-listings',
    title: 'Brad’s listings',
    intro: 'Explore selected listings presented by Brad Hazen.',
    sections: [],
    customBody: galleryMarkup + listingSourceNote
  },
  ...blogPages(posts),
  buyerWorksheetPage,
  ...content.communities,
  ...properties.map(property => ({
    slug: 'properties/' + property.slug,
    title: property.title,
    intro: property.address,
    sections: [],
    property
  }))
];

for (const page of pages) {
  const isHome = page.slug === '';
  const description = page.property
    ? page.property.description
    : page.slug === 'properties' && properties.length
      ? 'Explore Brad’s featured properties and ask about current details and availability.'
      : page.slug === 'testimonials' && testimonials.length
        ? 'Read experiences shared by Brad’s clients.'
        : page.intro;
  const seoPage = isHome ? {...page, socialPhoto: fishingPhoto} : page;
  const seo = pageSeo(seoPage, description);
  const source = newsletterSource(page);
  const mobileAction = page.service
    ? `<nav class="mobile-contact service-mobile-action" aria-label="Next step" hidden><a href="#inquiry">${e(page.service.primary[1])}</a></nav>`
    : page.slug === newsletterPage.slug || page.slug === unsubscribePage.slug || page.slug === homeownerPage.slug
      ? ''
      : mobileContact;
  const body =
    page.slug === unsubscribePage.slug
      ? leaveNewsletter()
      : page.slug === newsletterPage.slug
        ? signup('home', true)
        : isHome
          ? home
          : page.slug === 'about'
            ? aboutStory({
                intro: page.intro,
                portrait: agentPortrait('(max-width: 700px) 68vw, (max-width: 1100px) 32vw, 355px', 'eager'),
                breadcrumb: breadcrumbs(page),
                profiles: content.agentDetails.publicProfiles,
                brokerageMark,
                licenseLookup,
                escape: e
              }) + tripOffer
            : page.service
              ? serviceBody(page, {faqs, escape: e}) + tripOffer
              : page.guide
                ? editorialGuide(page, {escape: e, breadcrumb: breadcrumbs(page), credit: photoCredit})
                : `<section class="inner-hero outdoor-inner-hero"><h1>${e(page.title)}</h1>${outdoorPhotoCredit}</section><section class="section inner-content ${page.slug === 'contact' ? 'contact-page' : ''}">${breadcrumbs(page)}<p class="section-lead">${e(page.slug === 'properties' && properties.length ? 'Explore Brad’s featured properties. Contact him to confirm details or ask about a showing.' : page.slug === 'testimonials' && testimonials.length ? 'Read experiences shared by Brad’s clients.' : page.intro)}</p>${pageLinks(page)}${page.slug === 'listing-marketing' ? `<div class="page-actions">${button('#inquiry', 'Discuss My Listing Plan')}<a href="/home-valuation/">Request a Home Assessment</a></div>` : ''}${page.slug === 'communities' ? '<div class="page-actions"><a href="#compare" data-compare-jump hidden>Compare Communities →</a></div>' + areaGrid + communityCompare(content.communities) + '<p class="collection-note">Not sure where to start? Compare the places you visit every day, your preferred home features, and your moving timeline.</p>' : ''}${page.slug === 'properties' && properties.length ? propertyCards(properties) : ''}${page.property ? propertyDetail(page.property) : ''}${page.slug === 'properties' && !properties.length ? `<div class="empty-state"><p class="eyebrow">Your property search</p><h2>Let’s talk about the homes on your mind</h2><p>Share a property address or listing link with Brad, or tell him what you are looking for.</p>${button('/contact/#inquiry', 'Ask About a Property')}<a href="/communities/">Explore Local Communities</a></div>` : ''}${page.slug === 'testimonials' && testimonials.length ? reviewCards(testimonials) : ''}${page.slug === 'testimonials' && !testimonials.length ? `<div class="empty-state"><p class="eyebrow">Get to know Brad</p><h2>A conversation is a good place to start</h2><p>Read Brad’s introduction and bring your questions about your next move.</p>${button('/about/', 'Meet Brad')}</div>` : ''}${page.photo ? `<figure class="community-figure">${regionalImage(page.photo, {sizes: '(max-width: 700px) calc(100vw - 48px), 850px', className: 'community-hero'})}<figcaption class="imagery-note">${photoCredit(page.photo)}</figcaption></figure>` : ''}${page.slug === 'listing-marketing' ? sellerConversationChoices() : ''}${page.slug === 'seller-checklist' ? sellerWorksheet() : page.slug === 'buyer-checklist' ? buyerWorksheet() : ''}${page.slug === 'listing-photos' ? photoGuide() : ''}${page.slug === 'resources' ? resourceHub() : ''}${page.customBody || ''}${page.reviewedOn ? `<div class="community-guide-tools"><p>Local resources reviewed <time datetime="${page.reviewedOn}">October 29, 2026</time></p><nav aria-label="In this community guide">${page.sections.map(([title], i) => `<a href="#guide-section-${i + 1}">${e(title)}</a>`).join('')}</nav></div>` : ''}${pageSections(page)}${communitySpotlight(page.slug, photoCredit)}${page.reviewedOn ? '<aside class="community-next-step"><h2>Put your community research to work</h2><p>Compare your shortlisted areas, organize your questions, and explore current properties.</p><div class="page-actions"><a class="button" href="/search/">Open Property Search</a><a href="/buyer-checklist/">Use the buyer checklist</a><a href="/communities/">Compare communities</a></div></aside>' : ''}${page.slug === 'listing-marketing' ? sellerMarketingPage() : ''}${page.sources ? `<aside class="community-resources"><h2>Explore official local resources</h2>${page.sources.map(([label, url]) => `<a href="${e(url)}" target="_blank" rel="noopener noreferrer">${e(label)} ↗</a>`).join('')}<p>Community information is a starting point. Check official sources for current access and amenities.</p></aside>` : ''}${communityLinks(page)}${faqs(page)}${relatedResources(page)}${['seller-checklist', 'buyer-checklist', 'listing-photos', 'resources'].includes(page.slug) ? '' : page.property ? inquiry('property', page.property) : ['contact', 'listing-marketing'].includes(page.slug) ? inquiry(page.slug === 'listing-marketing' ? 'sell' : page.slug) : button('/contact/', 'Talk With Brad')}</section>${['contact', 'seller-checklist', 'buyer-checklist', 'listing-photos', 'resources'].includes(page.slug) ? '' : tripOffer + contact}`;
  let html = `<!doctype html><html lang="en-US" class="realty-site"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex,nofollow">${structuredData(seoPage, seo)}<title>${e(seo.title)}</title><link rel="canonical" href="${e(seo.url)}"><meta name="description" content="${e(seo.description)}"><link rel="preload" href="/assets/source-serif-4-600-normal.woff2" as="font" type="font/woff2" crossorigin><link rel="icon" href="/favicon.svg" type="image/svg+xml"><meta name="theme-color" content="#182b40"><meta property="og:type" content="${e(seo.openGraphType)}"><meta property="og:url" content="${e(seo.url)}"><meta name="twitter:card" content="summary_large_image"><meta property="og:title" content="${e(seo.title)}"><meta property="og:description" content="${e(seo.description)}"><meta property="og:site_name" content="Brad Hazen Real Estate"><meta property="og:locale" content="en_US"><meta property="og:image" content="${e(seo.image)}"><meta property="og:image:alt" content="${e(seo.imageAlt)}"><meta name="twitter:image" content="${e(seo.image)}"><meta name="twitter:image:alt" content="${e(seo.imageAlt)}"><link rel="stylesheet" href="/${cssName}"></head><body${page.slug === '' ? ' class="home-page"' : ['seller-checklist', 'buyer-checklist'].includes(page.slug) ? ' class="worksheet-page"' : page.slug === 'listing-photos' ? ' class="photo-guide-page"' : ''}>${header(page.slug)}<main id="main" tabindex="-1">${body}${source && page.slug !== newsletterPage.slug ? signup(source) : ''}</main>${footer}${mobileAction}<script src="/${jsName}" defer></script></body></html>`;
  const dir = path.join(root, 'dist', page.slug);
  await mkdir(dir, {recursive: true});
  await writeFile(path.join(dir, 'index.html'), fingerprint(html));
}
await mkdir(path.join(root, 'dist/resources'), {recursive: true});
await writeFile(path.join(root, 'dist/resources/seller-conversation-checklist.txt'), sellerChecklistText);
await writeFile(
  path.join(root, 'dist/resources/seller-conversation-checklist.pdf'),
  Buffer.from(
    sellerPdf({
      groups: sellerChecklist.map(([title], i) => ({
        title,
        items: sellerPrompts[i].map(label => ({label, reviewed: false}))
      }))
    }).output('arraybuffer')
  )
);
await writeFile(path.join(root, 'dist/resources/buyer-conversation-checklist.txt'), buyerChecklistText);
await writeFile(
  path.join(root, 'dist/resources/buyer-conversation-checklist.pdf'),
  Buffer.from(
    buyerPdf({
      groups: buyerGroups.map(([title, , prompts]) => ({
        title,
        items: prompts.map(label => ({label, reviewed: false}))
      }))
    }).output('arraybuffer')
  )
);

await writeFile(path.join(root, 'dist/robots.txt'), 'User-agent: *\nDisallow: /\n');
await writeFile(
  path.join(root, 'dist/_headers'),
  '/*\n' +
    Object.entries(securityHeaders)
      .map(([name, value]) => '  ' + name + ': ' + value + '\n')
      .join('') +
    '  X-Robots-Tag: noindex, nofollow\n  Referrer-Policy: strict-origin-when-cross-origin\n  Cache-Control: public, max-age=0, must-revalidate\n/assets/*\n  Cache-Control: public, max-age=31536000, immutable\n/styles.*.css\n  Cache-Control: public, max-age=31536000, immutable\n/site.*.js\n  Cache-Control: public, max-age=31536000, immutable\n'
);
console.log(`Built ${pages.length} public routes and a draft listing studio.`);

await writeFile(
  path.join(root, 'dist/404.html'),
  `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex,nofollow"><title>Page not found | Brad Hazen</title><link rel="icon" href="/favicon.svg" type="image/svg+xml"><link rel="stylesheet" href="/${cssName}"></head><body class="recovery-body"><a class="skip" href="#main">Skip to recovery options</a><header class="recovery-header"><a class="identity" href="/"><span class="agent-name">BRAD HAZEN</span><span class="brokerage">REAL ESTATE BROKER · REALTY PRO, INC.</span></a><a href="/">Back to Website</a></header><main id="main" data-recovery-shell>${publicRecoveryContent('page')}</main><footer class="recovery-footer"><span>Brad Hazen · Realty Pro, Inc.</span><a href="/privacy/">Privacy</a></footer></body></html>`
);

// Isolated prototype: no data from local drafts is included in the public build.
const model = await readFile(path.join(root, 'src/listing-model.js'), 'utf8');
const modelName = 'listing-model.' + createHash('sha256').update(model).digest('hex').slice(0, 12) + '.js';
const photoPreparation = (await readFile(path.join(root, 'src/photo-preparation.js'), 'utf8')).replace(
  './listing-model.js',
  './' + modelName
);
const photoPreparationName =
  'photo-preparation.' + createHash('sha256').update(photoPreparation).digest('hex').slice(0, 12) + '.js';
const contactSource = await readFile(path.join(root, 'src/contact.js'), 'utf8');
const contactName = 'contact.' + createHash('sha256').update(contactSource).digest('hex').slice(0, 12) + '.js';
const promotion = (await readFile(path.join(root, 'src/listing-promotion.js'), 'utf8')).replace(
  './contact.js',
  './' + contactName
);
const promotionName = 'listing-promotion.' + createHash('sha256').update(promotion).digest('hex').slice(0, 12) + '.js';
const recovery = await readFile(path.join(root, 'src/studio-recovery.js'), 'utf8');
const recoveryName = 'studio-recovery.' + createHash('sha256').update(recovery).digest('hex').slice(0, 12) + '.js';
const studio = (await readFile(path.join(root, 'src/studio.js'), 'utf8'))
  .replace('./listing-model.js', './' + modelName)
  .replace('./photo-preparation.js', './' + photoPreparationName)
  .replace('./listing-promotion.js', './' + promotionName)
  .replace('./studio-recovery.js', './' + recoveryName);
const studioName = 'studio.' + createHash('sha256').update(studio).digest('hex').slice(0, 12) + '.js';
await mkdir(path.join(root, 'dist/studio'), {recursive: true});
await writeFile(path.join(root, 'dist/studio', modelName), model);
await writeFile(path.join(root, 'dist/studio', recoveryName), recovery);
await writeFile(path.join(root, 'dist/studio', photoPreparationName), photoPreparation);
await writeFile(path.join(root, 'dist/studio', promotionName), promotion);
await writeFile(path.join(root, 'dist/studio', contactName), contactSource);
await writeFile(path.join(root, 'dist/studio', studioName), studio);
await writeFile(
  path.join(root, 'dist/studio/index.html'),
  studioPage(cssName).replace('/studio/studio.js', '/studio/' + studioName)
);
await mkdir(path.join(root, 'dist/studio/guide'), {recursive: true});
await writeFile(path.join(root, 'dist/studio/guide/index.html'), studioGuide(cssName));
await writeFile(path.join(root, 'dist/studio/guide/listing-studio-guide.txt'), studioGuideText);
await mkdir(path.join(root, 'dist/agent-login'), {recursive: true});
await writeFile(path.join(root, 'dist/agent-login/index.html'), fingerprint(agentLogin(cssName)));
// HTML uses hostname-aware indexing; immutable assets continue to bypass Functions.
await writeFile(
  path.join(root, 'dist/_routes.json'),
  JSON.stringify({
    version: 1,
    include: ['/*'],
    exclude: ['/assets/*', '/' + cssName, '/' + jsName, '/favicon.svg']
  })
);
await writeFile(
  path.join(root, 'dist/sitemap.xml'),
  '<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' +
    pages
      .filter(page => publicSearchPath('/' + page.slug + '/'))
      .map(page => {
        const {url, lastModified} = pageSeo(page, page.intro);
        return `<url><loc>${e(url)}</loc>${lastModified ? `<lastmod>${e(lastModified)}</lastmod>` : ''}</url>`;
      })
      .join('') +
    '</urlset>'
);
