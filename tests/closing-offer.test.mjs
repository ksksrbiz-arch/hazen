import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {closingOffer} from '../src/closing-offer.js';

test("closing offer keeps Brad's exact wording", () => {
  assert.equal(
    closingOffer,
    'With every closed transaction, I offer my clients a free salmon fishing trip on my boat.'
  );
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
});
