import {homeownerPath} from './homeowner-guide.mjs';
import {resourcePhotoCredits, resourcePhotos} from './resource-photos.mjs';
const groups = [
  {
    id: 'selling-resources',
    title: 'Preparing to sell',
    intro: 'Organize the property details and questions for your listing conversation.',
    items: [
      [
        '/seller-checklist/',
        'Guided planning tool',
        'Seller conversation checklist',
        'Review your goals, property facts, preparation and questions. Check prompts and print your notes.'
      ],
      [
        '/listing-photos/',
        'Preparation guide',
        'Plan your listing photos',
        'Explore room and outdoor shot planning, preparation and an organized photo handoff.'
      ],
      [
        '/listing-marketing/',
        'Listing guide',
        'Understand the listing approach',
        'Discuss property presentation, outreach channels, responsibilities and how feedback will be reviewed.'
      ],
      [
        '/home-valuation/',
        'Personal conversation',
        'Discuss your home’s value',
        'Prepare a request for Brad to discuss your property. This is a personal assessment, not an instant online estimate.'
      ]
    ]
  },
  {
    id: 'buying-resources',
    title: 'Planning your next move',
    intro: 'Explore places, clarify your priorities and bring your questions to Brad.',
    items: [
      [
        homeownerPath,
        'From Brad',
        'Building a home in Battle Ground',
        'Walk a Clark County property with Brad. Check access, permits, rainwater, well and septic records before buying or building.'
      ],
      [
        '/buyer-checklist/',
        'Guided planning tool',
        'Buyer conversation checklist',
        'Organize priorities, review preparation prompts and download or print your questions for Brad.'
      ],
      [
        '/buy/',
        'Buying guide',
        'Plan your home purchase',
        'Start with your priorities, preferred communities and the steps to discuss before buying.'
      ],
      [
        '/communities/',
        'Local guides',
        'Explore Clark County communities',
        'Explore six community guides, compare up to three areas and follow official local resource links.'
      ],
      [
        '/homes-with-boat-storage/',
        'Property tour guide',
        'Check boat and RV storage at a home',
        'Measure shop clearance, verify permits and compare trailer access to Columbia River launches.'
      ],
      [
        '/brads-listings/',
        'Brad’s property collection',
        'Explore featured properties',
        'Explore Brad’s automatically updated listings and open current property details.'
      ]
    ]
  }
];

export const resourcesPage = {
  slug: 'resources',
  title: 'Guides for your next move',
  intro:
    'Practical guides and preparation tools for buying, selling and talking with Brad. Explore freely; no registration is required.',
  sections: []
};
function resourceCard([href, type, title, detail]) {
  const {
    file,
    size: [width, height],
    alt = '',
    example
  } = resourcePhotos[href];
  return `<a class="resource-card" href="${href}">
    <div class="resource-card-photo">
      <img src="/assets/${file}" alt="${alt}" width="${width}" height="${height}" loading="lazy" decoding="async">
      ${example ? '<span>Example property</span>' : ''}
    </div>
    <div class="resource-card-copy">
      <span class="resource-type">${type}</span>
      <h3>${title}</h3>
      <p>${detail}</p>
      <span class="resource-action">Explore this step <span aria-hidden="true">→</span></span>
    </div>
  </a>`;
}

export function resourceHub() {
  return `<div class="resource-finder" data-resource-finder hidden><div><label for="resource-search">Find a guide or tool</label><input id="resource-search" type="search" maxlength="100" placeholder="Try photos, checklist or communities" aria-describedby="resource-search-help"><p id="resource-search-help">Search titles and descriptions. Combine a topic with buying or selling.</p></div><div><label for="resource-topic">Your next move</label><select id="resource-topic"><option value="all">Buying and selling</option><option value="selling-resources">Preparing to sell</option><option value="buying-resources">Planning to buy</option></select></div><button type="button" data-resource-clear>Clear filters</button><p class="resource-results" data-resource-count role="status" aria-live="polite" aria-atomic="true"></p></div><p class="resource-no-results" data-resource-empty hidden>No guides match those filters. Try a shorter topic or clear the filters to see all guides.</p><nav class="page-sections" aria-label="Resource categories"><span>Explore</span><a href="#selling-resources">Preparing to sell</a><a href="#buying-resources">Planning your next move</a></nav>${groups.map(group => `<section class="resource-group" id="${group.id}" aria-labelledby="${group.id}-heading"><p class="eyebrow">Your preparation tools</p><h2 id="${group.id}-heading">${group.title}</h2><p>${group.intro}</p><div class="resource-grid">${group.items.map(resourceCard).join('')}</div></section>`).join('')}${resourcePhotoCredits(groups.flatMap(group => group.items))}<aside class="resource-help"><div><h2>Not sure where to begin?</h2><p>Tell Brad what you have in mind. You can start a conversation before every decision is made.</p></div><a class="button" href="/contact/#inquiry">Talk With Brad</a></aside>`;
}

export function resourceOverview() {
  const tools = [
    ['/buyer-checklist/', 'Buyer checklist', 'Organize your budget, priorities and questions for a showing.'],
    ['/seller-checklist/', 'Seller checklist', 'Gather property details and outline your timing.'],
    ['/listing-photos/', 'Listing photo planner', 'Plan the rooms, exterior views and details to photograph.']
  ];
  return `<section class="home-toolkit home-wrap" aria-labelledby="home-preparation-heading">
    <div class="home-section-heading">
      <h2 id="home-preparation-heading">Buyer &amp; seller tools</h2>
      <a href="/resources/">All guides and tools <span aria-hidden="true">→</span></a>
    </div>
    <nav class="home-tool-links" aria-label="Conversation preparation">
      ${tools.map(([href, title, detail]) => `<a href="${href}"><div><strong>${title}</strong><span>${detail}</span></div><b aria-hidden="true">→</b></a>`).join('')}
    </nav>
  </section>`;
}

export function relatedResources(page) {
  const byPage = {
    sell: [
      ['/seller-checklist/', 'Seller checklist'],
      ['/listing-photos/', 'Photo preparation'],
      ['/listing-marketing/', 'Listing approach']
    ],
    buy: [
      ['/buyer-checklist/', 'Buyer checklist'],
      ['/communities/', 'Explore and compare communities'],
      ['/homes-with-boat-storage/', 'Boat and RV storage home guide'],
      ['/brads-listings/', 'Featured properties']
    ],
    'home-valuation': [
      ['/seller-checklist/', 'Organize your property details'],
      ['/listing-marketing/', 'Explore the listing approach']
    ],
    'buyer-checklist': [
      ['/communities/', 'Explore and compare communities'],
      ['/buy/', 'Buying guide'],
      ['/contact/#inquiry', 'Discuss your priorities']
    ],
    'seller-checklist': [
      ['/listing-photos/', 'Prepare your photos'],
      ['/listing-marketing/', 'Listing approach'],
      ['/home-valuation/', 'Discuss your home’s value']
    ],
    'listing-photos': [
      ['/seller-checklist/', 'Seller checklist'],
      ['/listing-marketing/', 'Listing approach']
    ],
    'listing-marketing': [
      ['/listing-photos/', 'Photo preparation'],
      ['/seller-checklist/', 'Seller checklist'],
      ['/home-valuation/', 'Home assessment']
    ],
    communities: [
      ['/buyer-checklist/', 'Organize your priorities'],
      ['/buy/', 'Buying guide']
    ]
  };
  const items = page.slug.startsWith('communities/')
    ? [
        ['/communities/', 'Explore and compare communities'],
        ['/buyer-checklist/', 'Buyer checklist'],
        ['/buy/', 'Buying guide'],
        ...(page.slug === 'communities/battle-ground' ? [[homeownerPath, 'Brad’s Battle Ground homeowner guide']] : []),
        ...(['communities/vancouver', 'communities/camas', 'communities/washougal'].includes(page.slug)
          ? [['/homes-with-boat-storage/#launch-access', 'Boat storage and Columbia River launch access']]
          : [])
      ]
    : byPage[page.slug] || [];
  return items.length
    ? `<aside class="resource-next" aria-labelledby="resource-next-heading"><div><p class="eyebrow">For your next step</p><h2 id="resource-next-heading">Keep useful guides close.</h2></div><nav aria-label="Related preparation resources">${items.map(([href, label]) => `<a href="${href}">${label} <span aria-hidden="true">→</span></a>`).join('')}<a href="/resources/">All guides and tools <span aria-hidden="true">→</span></a></nav></aside>`
    : '';
}
