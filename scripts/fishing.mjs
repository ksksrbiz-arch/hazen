export const fishingPhoto = {
  file: 'columbia-sunrise.webp',
  caption: 'Sunrise over the Columbia River and Mount Hood from Vancouver, Washington',
  author: 'Jeff Hollett',
  source: 'https://commons.wikimedia.org/wiki/File:Sunrise_at_Columbia_River_in_WA_-_52621439612.jpg',
  license: 'CC0 1.0',
  licenseUrl: 'https://creativecommons.org/publicdomain/zero/1.0/',
  date: '2023-01-11'
};

const fishingTopics = [
  [
    'columbia-river-salmon',
    'Columbia River Salmon Fishing',
    'Spring and fall Chinook are part of what keeps me coming back to the Columbia. Coho and the lower river around Buoy 10 are also part of the region’s salmon fishing story.'
  ],
  [
    'pacific-ocean-tuna',
    'Pacific Ocean Tuna Fishing',
    'When I head offshore, albacore tuna is one of the fish I go looking for in the Pacific.'
  ],
  [
    'halibut-and-lingcod',
    'Halibut & Lingcod Fishing',
    'Fishing for Pacific halibut and lingcod takes me out to the coast. It’s a different day on the water from chasing salmon on the Columbia.'
  ]
];

export const fishingPage = {
  slug: 'fishing-with-brad',
  title: 'Fishing With Brad',
  intro:
    'I’m Brad Hazen, a Southwest Washington real estate broker and Pacific Northwest fisherman. From spring Chinook on the Columbia to albacore offshore, time on the water is a big part of why I love living here.',
  socialPhoto: fishingPhoto,
  sections: [],
  customBody: `<div class="fishing-content">
    <nav class="fishing-topics" aria-label="Explore Fishing With Brad">
      ${fishingTopics.map(([id, title]) => `<a href="#${id}">${title.replaceAll('&', '&amp;')}</a>`).join('')}
      <a href="/homes-with-boat-storage/">Homes With Boat &amp; RV Storage</a>
    </nav>
    <div class="fishing-topic-grid">
      ${fishingTopics
        .map(
          ([id, title, description]) =>
            `<section id="${id}"><h2>${title.replaceAll('&', '&amp;')}</h2><p>${description}</p></section>`
        )
        .join('')}
    </div>
    <aside class="fishing-property"><h2>A home that fits life on the water</h2><p>Looking for a shop that fits your boat, acreage with room to turn a trailer, or a home near your favorite launch? Start with the details that matter to you.</p><a class="button" href="/homes-with-boat-storage/">Explore Boat &amp; RV Storage</a> <a href="/communities/">Explore Southwest Washington</a></aside>
  </div>`
};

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
