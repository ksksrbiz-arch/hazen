import {escapeHTML as e} from './collections.mjs';

const images = {
  'battle-ground-home': [
    1200,
    900,
    'The gabled home Brad built, viewed from the front lawn',
    'The home I built on two acres in Battle Ground about 30 years ago.',
    'Photo used with Brad Hazen’s permission'
  ],
  'battle-ground-back': [
    1200,
    900,
    'The back of the Battle Ground home, with its covered porch facing the lawn',
    'The covered porch and back yard.',
    'Photo used with Brad Hazen’s permission'
  ],
  'battle-ground-shop': [
    1200,
    900,
    'A metal shop with tall roll-up doors, a white pickup parked beside it',
    'The shop and its tall roll-up doors.',
    'Photo used with Brad Hazen’s permission'
  ],
  'boat-salmon': [
    900,
    1200,
    'Brad aboard a fishing boat holding up two salmon',
    'Two salmon aboard the boat in a photo from Brad’s fishing trips.'
  ],
  'lewis-river-salmon': [
    900,
    1200,
    'Brad with a fish beside a wooded riverbank',
    'A spring trip on the North Fork Lewis River.'
  ],
  'salmon-closeup': [
    1200,
    900,
    'Brad holds up a salmon aboard a boat',
    'A closer view of a salmon Brad brought aboard.'
  ],
  'columbia-river-salmon': [
    900,
    1200,
    'Brad holding a salmon on the Columbia River',
    'Fall salmon fishing on the Columbia above Bonneville Dam.'
  ],
  'river-boat-catch': [
    900,
    1200,
    'Brad holding a catch on a boat under a cloudy sky',
    'A catch aboard the boat on one of Brad’s trips.'
  ],
  'cabin-boat-trailer': [
    1200,
    900,
    'A cabin boat seen from the bow on its trailer',
    'The bow, trailer tongue and equipment above the cabin all affect the space a boat needs.'
  ],
  duckworth: [
    1200,
    900,
    'The stern of Brad’s Duckworth Pacific Navigator on a trailer',
    'The 20-foot Duckworth Brad used below Bonneville Dam, with the motor and trailer in view.'
  ],
  'newport-halibut-side': [
    900,
    1200,
    'Side view of Brad holding a large halibut on deck',
    'Brad aboard the boat with his halibut off Newport, Oregon.'
  ],
  'newport-halibut': [
    900,
    1200,
    'Brad holding a large Pacific halibut offshore',
    'Brad reported a 55-pound halibut about 25 miles off Newport, Oregon.'
  ],
  'buoy-10-marina': [
    825,
    1100,
    'Brad aboard a boat at a marina with a bright orange vessel behind him',
    'From Brad’s Buoy 10 fishing photos near the mouth of the Columbia.'
  ],
  'buoy-10-salmon': [
    1200,
    900,
    'Brad displaying a salmon horizontally with blue water behind him',
    'A salmon from one of Brad’s Buoy 10 trips.'
  ]
};

export function bradPhoto(key) {
  const [width, height, alt, caption, credit = 'Photo supplied by Brad Hazen'] = images[key];
  return `<figure class="brad-field-photo">
    <img src="/assets/brad-${e(key)}.webp" width="${width}" height="${height}" alt="${e(alt)}" loading="lazy" decoding="async">
    <figcaption>${e(caption)} <span>${e(credit)}</span></figcaption>
  </figure>`;
}

export function bradPhotos(keys) {
  return keys.length === 1 ? bradPhoto(keys[0]) : `<div class="brad-field-pair">${keys.map(bradPhoto).join('')}</div>`;
}
