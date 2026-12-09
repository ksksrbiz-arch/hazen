import {fishingTopics} from './fishing-topics.mjs';

export const fishingPhoto = {
  file: 'columbia-sunrise.webp',
  caption: 'Sunrise over the Columbia River and Mount Hood from Vancouver, Washington',
  author: 'Jeff Hollett',
  source: 'https://commons.wikimedia.org/wiki/File:Sunrise_at_Columbia_River_in_WA_-_52621439612.jpg',
  license: 'CC0 1.0',
  licenseUrl: 'https://creativecommons.org/publicdomain/zero/1.0/',
  date: '2023-01-11'
};

const fishingPath = '/fishing-with-brad/';
const boatStoragePath = '/homes-with-boat-storage/';

const guideCards = `<div class="fishing-card-grid">
  ${fishingTopics
    .map(
      ({id, title, label, summary, photo}) => `<article class="fishing-card" id="${id}">
        <a href="${fishingPath}${id}/">
          <img src="/assets/${photo.file}" width="${photo.width}" height="${photo.height}" alt="" loading="lazy" decoding="async">
          <div class="fishing-card-copy">
            <p class="fishing-kicker">${label}</p>
            <h3>${title.replaceAll('&', '&amp;')}</h3>
            <p>${summary}</p>
            <span class="fishing-card-action" aria-hidden="true">Read the guide <span>→</span></span>
          </div>
        </a>
      </article>`
    )
    .join('')}
</div>`;

const propertyBanner = `<aside class="fishing-property">
  <div>
    <h2>Find a home with room for the boat.</h2>
    <p>Compare shop clearance, trailer access and the drive to your favorite launch.</p>
  </div>
  <div class="fishing-property-links">
    <a href="${boatStoragePath}">Boat &amp; RV Storage Guide <span aria-hidden="true">→</span></a>
    <a href="/communities/">Explore Local Communities <span aria-hidden="true">→</span></a>
  </div>
</aside>`;

export const fishingHomeSection = `<section class="home-outdoors" id="fishing-guides" aria-labelledby="home-outdoors-title">
  <div class="fishing-section-wrap">
    <div class="fishing-section-heading">
      <div>
        <p class="fishing-kicker">Pacific Northwest Fishing</p>
        <h2 id="home-outdoors-title">Fishing With Brad</h2>
        <p>From Chinook on the Columbia to albacore offshore, find out where to start and what to check before you go.</p>
      </div>
      <a href="${fishingPath}">Explore Fishing With Brad <span aria-hidden="true">→</span></a>
    </div>
    ${guideCards}
    ${propertyBanner}
  </div>
</section>`;

export const fishingPage = {
  slug: 'fishing-with-brad',
  title: 'Fishing With Brad',
  intro:
    'I’m Brad Hazen, a Southwest Washington real estate broker and Pacific Northwest fisherman. From spring Chinook on the Columbia to albacore offshore, time on the water is a big part of why I love living here.',
  socialPhoto: fishingPhoto,
  sections: [],
  customBody: `<section class="fishing-content" aria-labelledby="fishing-guides-title">
    <h2 id="fishing-guides-title">Start with a fishing guide</h2>
    ${guideCards}
    ${propertyBanner}
  </section>`
};

export const fishingGuidePages = fishingTopics.map(({id, title, intro, photo, sections}) => ({
  slug: `fishing-with-brad/${id}`,
  title,
  intro,
  image: photo.file,
  photo: {...photo, license: 'Public domain', licenseUrl: 'https://creativecommons.org/publicdomain/mark/1.0/'},
  socialPhoto: fishingPhoto,
  sections
}));

export const boatStoragePage = {
  slug: 'homes-with-boat-storage',
  title: 'Homes With Boat & RV Storage in Southwest Washington',
  intro:
    'A large shop can look great in a listing. The real test is whether your boat, RV or trailer clears the door and you can get it in and out comfortably.',
  socialPhoto: fishingPhoto,
  sections: [
    [
      'Measure the whole setup',
      'Measure the boat on its trailer from the hitch to the farthest point, then measure its height with the tallest fixed gear in place. Compare those numbers with the clear door opening, the usable interior depth and any overhead obstructions.'
    ],
    [
      'Check the route from the road to the shop',
      'Look at gate width, driveway grade, tight turns and room to back or turn around. If you plan to store a boat or RV outdoors, ask about recorded restrictions and confirm any applicable rules for that address.'
    ],
    [
      'Compare acreage, waterfront and nearby launches',
      'Think through how often you launch and how far you’re willing to tow. If a property is advertised with water access, verify what that access includes and what rights transfer with the property.'
    ]
  ],
  customBody:
    '<div class="page-actions"><a class="button" href="/search/">Search Properties</a><a href="/fishing-with-brad/">Fishing With Brad</a></div>'
};
