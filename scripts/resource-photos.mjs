const pexels = 'https://www.pexels.com/photo/';
const pexelsLicense = 'https://www.pexels.com/license/';

export const resourcePhotos = {
  '/seller-checklist/': {
    file: 'resource-seller-checklist.webp',
    size: [880, 495],
    credit: 'Jakub Zerdzicki',
    source: pexels + 'hand-writing-on-notebook-with-checklist-35719571/'
  },
  '/listing-photos/': {
    file: 'resource-listing-photos.webp',
    size: [880, 495],
    credit: 'Vitaly Gariev',
    source: pexels + 'man-sitting-with-camera-on-tripod-23224703/'
  },
  '/listing-marketing/': {
    file: 'resource-listing-approach.webp',
    size: [880, 587],
    credit: 'Thirdman',
    source: pexels + 'a-house-for-sale-8482520/'
  },
  '/home-valuation/': {
    file: 'resource-home-value.webp',
    size: [880, 587],
    credit: 'RDNE Stock project',
    source: pexels + 'a-person-holding-a-paper-with-a-picture-of-a-house-8293777/'
  },
  '/resources/battle-ground-homeowner-guide/': {
    file: 'brad-battle-ground-home.webp',
    size: [1200, 900],
    alt: 'The home Brad built in Battle Ground, seen from the front lawn',
    credit: 'Used with Brad Hazen’s permission'
  },
  '/buyer-checklist/': {
    file: 'resource-buyer-checklist.webp',
    size: [880, 587],
    credit: 'RDNE Stock project',
    source: pexels + 'real-estate-agent-giving-a-printed-document-to-a-buyer-8292793/'
  },
  '/buy/': {
    file: 'resource-home-purchase.webp',
    size: [880, 587],
    credit: 'Pavel Danilyuk',
    source: pexels + 'an-agent-touring-the-clients-on-the-house-7937686/'
  },
  '/communities/': {
    file: 'community-vancouver-640.webp',
    size: [640, 424],
    alt: 'Grant Street Pier on the Vancouver waterfront',
    credit: 'Steve Morgan',
    source:
      'https://commons.wikimedia.org/wiki/File:Side_view_of_Grant_St_Pier_from_NW_-_Vancouver,_Washington_(2020).jpg',
    license: 'CC BY-SA 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/'
  },
  '/homes-with-boat-storage/': {
    file: 'brad-duckworth.webp',
    size: [1200, 900],
    alt: 'Brad’s Duckworth on its trailer, with the outboard motor and cabin equipment in view',
    credit: 'Used with Brad Hazen’s permission'
  },
  '/brads-listings/': {
    file: 'resource-featured-property.webp',
    size: [880, 587],
    credit: 'Curtis Adams',
    source: pexels + 'trees-behind-a-house-8031875/',
    example: true
  }
};

export function resourcePhotoCredits(items) {
  return `<details class="resource-photo-credits"><summary>Photography credits</summary><ul>
    ${items
      .map(([href, , title]) => {
        const {source, credit, license = 'Pexels License', licenseUrl = pexelsLicense} = resourcePhotos[href];
        return `<li>${title} · ${source ? `<a href="${source}">${credit}</a> · <a href="${licenseUrl}">${license}</a>` : credit}</li>`;
      })
      .join('')}
  </ul></details>`;
}
