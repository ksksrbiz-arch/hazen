import {guideReviewDate} from './guide-content.mjs';
import {fishingTopics} from './fishing-topics.mjs';
import {siteOrigin} from '../server/site-domain.js';

const portrait = {
  file: 'brad-hazen-portrait-800.webp',
  caption: 'Brad Hazen, Southwest Washington real estate broker with Realty Pro, Inc.'
};

const titles = {
  '': 'Brad Hazen | Clark County, WA Real Estate',
  'resources/battle-ground-homeowner-guide': 'Building a Home in Battle Ground, WA | Brad Hazen',
  buy: 'Buying a Home in Clark County, WA | Brad Hazen',
  sell: 'Sell Your Clark County Property | Brad Hazen',
  about: 'Brad Hazen | Realty Pro Broker in Clark County, WA',
  communities: 'Clark County, WA Community Guides | Brad Hazen',
  search: 'Search Clark County Homes & Property | Brad Hazen',
  'fishing-with-brad': 'Fishing With Brad | Columbia River & Washington Coast',
  'fishing-with-brad/columbia-river-salmon': 'Columbia River Salmon & Buoy 10 Guide | Brad Hazen',
  'fishing-with-brad/pacific-ocean-tuna': 'Washington Albacore Tuna Fishing Guide | Brad Hazen',
  'fishing-with-brad/halibut-and-lingcod': 'Washington Coast Halibut & Lingcod Guide | Brad Hazen',
  'homes-with-boat-storage': 'Clark County Boat & RV Storage Home Guide | Brad Hazen',
  'brads-listings': 'Brad Hazen Listings | Clark County, WA Real Estate',
  'home-valuation': 'Request a Property Assessment | Brad Hazen',
  contact: 'Contact Brad Hazen | Realty Pro, Inc.',
  resources: 'Home Buyer & Seller Planning Guides | Brad Hazen',
  'buyer-checklist': 'Home Buyer Conversation Checklist | Brad Hazen',
  'seller-checklist': 'Home Seller Preparation Checklist | Brad Hazen',
  'listing-marketing': 'Property Presentation & Selling Plan | Brad Hazen',
  'listing-photos': 'Prepare Your Home for Listing Photos | Brad Hazen'
};

const descriptions = {
  about:
    'Meet Brad Hazen, a Realty Pro broker serving Southwest Washington. Learn how his Clark County review engineering and land surveying experience informs his work.',
  buy: 'Buying in Clark County, Washington? Compare communities, prepare for showings and organize property questions with Realty Pro broker Brad Hazen.',
  sell: 'Selling a home in Clark County, Washington? See how Brad Hazen helps plan pricing conversations, property preparation and listing presentation.',
  search:
    'Search Clark County, WA houses, condos and land by city, price and property type. Open listing details and bring your shortlist to Brad Hazen.',
  'brads-listings':
    'Browse homes and land listed by Brad Hazen with Realty Pro, Inc. in Southwest Washington, and open property details for the current listing information.',
  'home-valuation':
    'Talk with Brad Hazen about a market assessment for your Clark County, Washington property. Start with the address, property details and your selling plans.',
  'fishing-with-brad':
    'Plan fishing on the Columbia River and Washington coast with guides to Buoy 10 salmon, offshore albacore from Westport and Ilwaco, and halibut and lingcod.',
  'communities/vancouver':
    'Compare Vancouver, WA neighborhoods and Columbia River waterfront access. Explore Grant Street Pier and the Renaissance Trail, then plan a property visit.',
  'communities/ridgefield':
    'Explore Ridgefield, WA before buying a home. Compare downtown and Abrams Park trails, refuge access and what to check in newer subdivisions.',
  'communities/camas':
    'Explore Camas, WA around Lacamas Lake, Round Lake and Lacamas Regional Park. Compare trail access, home sites and questions to ask about private access.',
  'communities/battle-ground':
    'Compare Battle Ground, WA homes and surrounding land. Explore Fairgrounds Park and Battle Ground Lake, plus questions about utilities and road access.',
  'communities/brush-prairie':
    'Research homes and acreage in Brush Prairie, WA. Check parcel and permit records, compare usable outdoor space, and explore Hockinson Meadows.',
  'communities/washougal':
    'Compare Washougal, WA homes near the Columbia River waterfront and Steigerwald Lake. Check public trails and what a listing’s waterfront access really includes.'
};

export function pageSeo(page, description) {
  const community = page.slug.startsWith('communities/');
  const photo = page.photo || page.socialPhoto || (page.slug === 'about' ? portrait : null);
  return {
    title: community
      ? `${page.title}, WA Community Guide | Brad Hazen`
      : titles[page.slug] || `${page.title} | Brad Hazen`,
    description: page.guide?.description || descriptions[page.slug] || description,
    url: `${siteOrigin}/${page.slug}${page.slug ? '/' : ''}`,
    image: `${siteOrigin}/assets/${photo?.file || 'columbia-sunrise.webp'}`,
    imageAlt: photo?.caption || 'Sunrise over the Columbia River and Mount Hood from Vancouver, Washington',
    openGraphType: page.guide ? 'article' : 'website',
    lastModified: page.guide ? page.guide.reviewedOn || guideReviewDate : undefined
  };
}

// Brad's public Google Business Profile (context/references/gbp.md).
export const googleProfileUrl = 'https://www.google.com/maps?cid=9992115003806857439';

export function structuredData(page, seo) {
  const origin = siteOrigin;
  // RealEstateAgent is an Organization subtype, so existing publisher references stay valid.
  // Only facts already published on the site: name, phone, portrait, brokerage and the county in the title.
  const editorial = {
    '@type': 'RealEstateAgent',
    '@id': origin + '/#editorial',
    name: 'Brad Hazen Real Estate',
    url: origin + '/',
    image: origin + '/assets/' + portrait.file,
    telephone: '+1-360-921-9484',
    sameAs: [googleProfileUrl],
    // Same areas as Brad's Google Business Profile; keep both in step (context/references/gbp.md).
    areaServed: [
      {'@type': 'AdministrativeArea', name: 'Clark County, Washington'},
      {'@type': 'City', name: 'Battle Ground, Washington'},
      {'@type': 'City', name: 'Vancouver, Washington'},
      {'@type': 'City', name: 'Camas, Washington'},
      {'@type': 'City', name: 'Washougal, Washington'},
      {'@type': 'City', name: 'Ridgefield, Washington'},
      {'@type': 'Place', name: 'Brush Prairie, Washington'},
      {'@type': 'Place', name: 'Salmon Creek, Washington'}
    ],
    parentOrganization: {'@type': 'Organization', name: 'Realty Pro, Inc.', url: 'https://www.realtypronw.net/'}
  };
  const person = {
    '@type': 'Person',
    '@id': origin + '/#brad',
    name: 'Brad Hazen',
    jobTitle: 'Real Estate Broker',
    url: origin + '/about/',
    image: origin + '/assets/' + portrait.file,
    telephone: '+1-360-921-9484',
    email: 'b.hazen@hotmail.com',
    sameAs: ['https://www.realtypronw.net/team/brad-hazen'],
    worksFor: {'@type': 'Organization', name: 'Realty Pro, Inc.', url: 'https://www.realtypronw.net/'}
  };
  const website = {
    '@type': 'WebSite',
    '@id': origin + '/#website',
    url: origin + '/',
    name: 'Brad Hazen Real Estate',
    publisher: {'@id': editorial['@id']},
    inLanguage: 'en-US'
  };
  const webpage = {
    '@type':
      page.slug === 'about'
        ? 'ProfilePage'
        : page.slug === 'contact'
          ? 'ContactPage'
          : page.slug === 'fishing-with-brad' || page.slug === 'resources'
            ? 'CollectionPage'
            : 'WebPage',
    '@id': seo.url + '#webpage',
    url: seo.url,
    name: seo.title,
    description: seo.description,
    isPartOf: {'@id': website['@id']},
    publisher: {'@id': editorial['@id']},
    inLanguage: 'en-US'
  };
  const graph = [person, editorial, website, webpage];
  if (page.slug === 'about' || page.slug === 'contact') webpage.mainEntity = {'@id': person['@id']};
  if (!page.slug) webpage.about = {'@id': person['@id']};

  const photo = page.photo || page.socialPhoto;
  if (photo?.source && photo.licenseUrl) {
    const image = {
      '@type': 'ImageObject',
      '@id': seo.url + '#primary-image',
      contentUrl: seo.image,
      caption: photo.caption,
      creditText: `${photo.author} · ${photo.license}`,
      license: photo.licenseUrl,
      isBasedOn: photo.source,
      ...(photo.width && photo.height ? {width: photo.width, height: photo.height} : {})
    };
    graph.push(image);
    webpage.primaryImageOfPage = {'@id': image['@id']};
  }
  if (page.guide) {
    const article = {
      '@type': 'Article',
      '@id': seo.url + '#article',
      mainEntityOfPage: {'@id': webpage['@id']},
      headline: page.title,
      description: seo.description,
      image: webpage.primaryImageOfPage || seo.image,
      dateModified: seo.lastModified,
      author: {'@id': page.guide.byline ? person['@id'] : editorial['@id']},
      publisher: {'@id': editorial['@id']},
      inLanguage: 'en-US',
      citation: [...new Set(page.guide.sections.flatMap(section => (section.links || []).map(([, url]) => url)))]
    };
    graph.push(article);
    webpage.mainEntity = {'@id': article['@id']};
  }
  if (page.slug === 'fishing-with-brad') {
    const guideList = {
      '@type': 'ItemList',
      '@id': seo.url + '#fishing-guides',
      itemListElement: fishingTopics.map(({id, title}, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        name: title,
        url: seo.url + id + '/'
      }))
    };
    graph.push(guideList);
    webpage.mainEntity = {'@id': guideList['@id']};
  }
  if (page.slug.startsWith('communities/')) {
    const place = {
      '@type': 'Place',
      '@id': seo.url + '#community',
      name: `${page.title}, Washington`,
      address: {'@type': 'PostalAddress', addressRegion: 'WA', addressCountry: 'US'}
    };
    graph.push(place);
    webpage.about = {'@id': place['@id']};
  }
  if (page.slug) {
    const items = [{'@type': 'ListItem', position: 1, name: 'Home', item: origin + '/'}];
    if (page.slug.startsWith('communities/'))
      items.push({'@type': 'ListItem', position: 2, name: 'Communities', item: origin + '/communities/'});
    if (page.slug.startsWith('resources/'))
      items.push({'@type': 'ListItem', position: 2, name: 'Guides & Tools', item: origin + '/resources/'});
    if (page.slug.startsWith('fishing-with-brad/'))
      items.push({'@type': 'ListItem', position: 2, name: 'Fishing With Brad', item: origin + '/fishing-with-brad/'});
    items.push({'@type': 'ListItem', position: items.length + 1, name: page.title, item: seo.url});
    graph.push({'@type': 'BreadcrumbList', '@id': seo.url + '#breadcrumb', itemListElement: items});
    webpage.breadcrumb = {'@id': seo.url + '#breadcrumb'};
  }
  return (
    '<script type="application/ld+json">' +
    JSON.stringify({'@context': 'https://schema.org', '@graph': graph}).replaceAll('<', '\\u003c') +
    '</script>'
  );
}
