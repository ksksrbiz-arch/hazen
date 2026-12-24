import test from 'node:test';
import assert from 'node:assert/strict';
import {existsSync, readFileSync} from 'node:fs';
import {closingOffer, closingOfferTitle} from '../src/closing-offer.js';

test("closing offer keeps Brad's exact wording", () => {
  assert.equal(
    closingOffer,
    'With every closed transaction, I offer my clients a free salmon fishing trip on my boat.'
  );
  assert.equal(closingOfferTitle, 'Free salmon fishing trip');
});

test('every page template renders the offer from the single source', () => {
  const build = readFileSync('scripts/build.mjs', 'utf8');
  assert.match(build, /from '\.\.\/src\/closing-offer\.js'/);
  assert.match(build, /class="trip-offer"/);
  assert.match(build, /class="footer-offer">\$\{e\(closingOffer\)\}/);
  assert.match(build, /\? '' : tripOffer \+ contact\}/);
  assert.match(build, /\$\{tripOffer\}\r?\n\$\{fishingHomeSection\}/);
  assert.match(build, /\}\) \+ tripOffer/);
  assert.match(build, /serviceBody\(page, \{faqs, escape: e\}\) \+ tripOffer/);
  assert.equal(build.includes(closingOffer), false, 'the wording must live only in src/closing-offer.js');
  assert.equal(build.includes(closingOfferTitle), false, 'the hero label must live only in src/closing-offer.js');
});

test('the homepage hero shows the offer above the buttons and keeps its existing text', () => {
  const build = readFileSync('scripts/build.mjs', 'utf8');
  const hero = build.slice(
    build.indexOf('<section class="hero outdoor-hero">'),
    build.indexOf('<nav class="home-paths')
  );
  assert.match(hero, /class="hero-offer"/);
  assert.match(hero, /\$\{e\(closingOfferTitle\)\}/);
  assert.match(hero, /\$\{e\(closingOffer\)\}/);
  assert.ok(hero.indexOf('outdoor-hero-intro') < hero.indexOf('hero-offer'), 'offer follows the existing intro');
  assert.ok(hero.indexOf('hero-offer') < hero.indexOf('outdoor-hero-actions'), 'offer sits above the buttons');
  for (const kept of ['Find your home.', 'Live your adventure.', 'Search Properties', 'Explore Fishing Guides']) {
    assert.ok(hero.includes(kept), `hero keeps "${kept}"`);
  }
});

test('the offer band uses Brad’s own boat photo that ships with the site', () => {
  const build = readFileSync('scripts/build.mjs', 'utf8');
  assert.match(build, /class="trip-offer-photo"><img src="\/assets\/brad-boat-salmon\.webp"/);
  assert.ok(existsSync('src/assets/brad-boat-salmon.webp'));
});
