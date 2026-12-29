import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {listingCardClient} from '../src/listing-card-client.js';
import {widgetStyle} from '../server/ylopo-gallery.js';
import {pageSeo, structuredData} from '../scripts/seo.mjs';
import {contact} from '../src/contact.js';

// Minimal stand-ins for the provider card markup the decorator reads.
function block(label, value) {
  const labelNode = {textContent: label};
  return {dataset: {}, textContent: label + value, querySelector: sel => (sel === '.label' ? labelNode : null)};
}
function card(blocks) {
  const photo = {
    href: 'https://bradhazen.realtypronw.net/search/detail/1',
    setAttribute() {},
    querySelector: () => null
  };
  const detail = {textContent: 'View property details ↗', setAttribute() {}};
  return {
    querySelector: sel =>
      ({
        'a[href]': photo,
        '.gallery-card-b-address-block': {innerText: 'East Yacolt Road'},
        '.gallery-detail-link': detail
      })[sel] || null,
    querySelectorAll: sel => (sel === '.info-block' ? blocks : [])
  };
}
const decorate = new Function(`${listingCardClient}; return decorateListingCard;`)();

test('Land cards hide zero beds, baths and square feet but keep price and real counts', () => {
  const price = block('Price', '$2,000,000');
  const beds = block('Beds', '0');
  const baths = block('Baths', '0');
  const sqft = block('Sqft', '0');
  decorate(card([price, beds, baths, sqft]));
  assert.equal('zeroValue' in price.dataset, false);
  for (const hidden of [beds, baths, sqft]) assert.equal('zeroValue' in hidden.dataset, true);

  const dotted = block('Sq. Ft.', '0.0');
  decorate(card([dotted]));
  assert.equal('zeroValue' in dotted.dataset, true);

  const homeBeds = block('Beds', '3');
  const homeSqft = block('Sqft', '1,850');
  decorate(card([homeBeds, homeSqft]));
  assert.equal('zeroValue' in homeBeds.dataset, false);
  assert.equal('zeroValue' in homeSqft.dataset, false);
});

test('Featured gallery photos fill the card and zero-value facts are hidden by style', () => {
  assert.match(widgetStyle, /\.full-background-img \.img\{width:100%!important;height:100%!important\}/);
  assert.match(widgetStyle, /gallery-card-b-image-container img\{object-fit:cover;width:100%!important\}/);
  assert.match(widgetStyle, /\.info-block\[data-zero-value\]\{display:none!important\}/);
});

test('Site structured data identifies Brad’s real estate business using published facts only', () => {
  const page = {slug: '', title: 'Home'};
  const graph = JSON.parse(structuredData(page, pageSeo(page, 'Home')).match(/>(.*)<\/script>/s)[1])['@graph'];
  const agent = graph.find(node => node['@type'] === 'RealEstateAgent');
  assert.ok(agent);
  assert.equal(agent.telephone.replace(/\D/g, ''), contact.phoneHref.replace(/\D/g, ''));
  assert.equal(agent.parentOrganization.name, 'Realty Pro, Inc.');
  assert.deepEqual(agent.sameAs, ['https://www.google.com/maps?cid=9992115003806857439']);
  assert.match(
    readFileSync(new URL('../scripts/build.mjs', import.meta.url), 'utf8'),
    /href="\$\{googleProfileUrl\}"/,
    'the footer links to the Google Business Profile'
  );
  assert.equal(agent.founder, undefined, 'no founding claim until confirmed');
  assert.deepEqual(
    agent.areaServed.map(area => area.name),
    [
      'Clark County, Washington',
      'Battle Ground, Washington',
      'Vancouver, Washington',
      'Camas, Washington',
      'Washougal, Washington',
      'Ridgefield, Washington',
      'Brush Prairie, Washington',
      'Salmon Creek, Washington'
    ],
    'service areas match the Google Business Profile (context/references/gbp.md)'
  );
  assert.equal(agent.address, undefined, 'no office address until confirmed');
  assert.equal(graph.find(node => node['@type'] === 'WebSite').publisher['@id'], agent['@id']);
});
