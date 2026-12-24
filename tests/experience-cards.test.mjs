import test from 'node:test';
import assert from 'node:assert/strict';
import {experienceHighlights} from '../scripts/broker-sources.mjs';
import {aboutStory} from '../scripts/about.mjs';

test('experience cards lead with broker tenure and keep the brokerage visible', () => {
  const text = experienceHighlights.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ');
  assert.match(text, /27 years Real estate broker · Realty Pro, Inc\./);
  assert.match(text, /22\+ years Clark County review engineering/);
  assert.match(text, /22\+ years Land surveying experience/);
});

test('About shows the cards once, in place of the old role line', () => {
  const html = aboutStory({
    intro: '',
    portrait: '',
    breadcrumb: '',
    profiles: [],
    brokerageMark: '',
    licenseLookup: '#',
    escape: value => value
  });
  assert.equal(html.split('class="broker-experience"').length, 2);
  assert.doesNotMatch(html, /brad-role/);
});
