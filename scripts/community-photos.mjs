import {escapeHTML as e} from './collections.mjs';

export const localPhotos = {
  marshall: {
    file: 'local-marshall-house.webp',
    width: 1440,
    height: 960,
    caption: 'Marshall House on Officers Row in Vancouver, Washington',
    author: 'Visitor7',
    date: '2013-11-13',
    source: 'https://commons.wikimedia.org/wiki/File:The_Marshall_House-1.jpg',
    license: 'CC BY-SA 3.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/'
  },
  mill: {
    file: 'local-cedar-creek-mill.webp',
    width: 1100,
    height: 825,
    caption: 'Cedar Creek Grist Mill in Clark County, Washington',
    author: 'Robert Gaskin',
    date: '2010-01-05',
    source: 'https://commons.wikimedia.org/wiki/File:Cedar_Creek_Grist_Mill_-_Clark_County_WA.jpg',
    license: 'CC BY 2.0',
    licenseUrl: 'https://creativecommons.org/licenses/by/2.0/'
  },
  lacamas: {
    file: 'local-lacamas-trail.webp',
    width: 1440,
    height: 960,
    caption: 'Footbridge on the Lacamas Lake Trail in Camas, Washington',
    author: 'Jake Melara',
    date: '2015-08-21',
    source: 'https://commons.wikimedia.org/wiki/File:Lacamas_Lake_Trail,_Camas,_United_States_(Unsplash).jpg',
    license: 'CC0 1.0',
    licenseUrl: 'https://creativecommons.org/publicdomain/zero/1.0/'
  }
};

const communityDimensions = {
  'community-vancouver.webp': [1280, 848],
  'community-ridgefield.webp': [1050, 1400, 480],
  'community-camas.webp': [1280, 960],
  'community-battle-ground.webp': [1280, 853],
  'community-brush-prairie.webp': [1280, 853],
  'community-washougal.webp': [1280, 852]
};

export function regionalImage(photo, {sizes, className = ''}) {
  const [width, height, smallWidth = 640] = communityDimensions[photo.file] || [photo.width, photo.height];
  const small = photo.file.replace('.webp', '-640.webp');
  return `<img${className ? ` class="${e(className)}"` : ''} src="/assets/${e(small)}" srcset="/assets/${e(small)} ${smallWidth}w, /assets/${e(photo.file)} ${width}w" sizes="${e(sizes)}" width="${width}" height="${height}" alt="${e(photo.caption)}" decoding="async" loading="lazy">`;
}

const spotlights = {
  'communities/vancouver': {
    photo: localPhotos.marshall,
    title: 'Officers Row',
    copy: 'The historic Marshall House is one of the landmarks along Officers Row. Pair a look around Fort Vancouver with a waterfront visit and a drive along the routes you would use on a typical day.'
  },
  'communities/camas': {
    photo: localPhotos.lacamas,
    title: 'Beyond downtown Camas',
    copy: 'Visit downtown and the Lacamas Lake trails on the same outing to see which places you might use regularly. Check the county’s current trail notices when deciding where to start.'
  },
  'communities/battle-ground': {
    photo: localPhotos.mill,
    title: 'A drive north of Battle Ground',
    copy: 'The Cedar Creek Grist Mill sits north of town in Clark County. It’s a stop to consider when you’re getting to know the roads and places beyond the city.'
  }
};

export function communitySpotlight(slug, credit) {
  const spotlight = spotlights[slug];
  if (!spotlight) return '';
  const {photo, title, copy} = spotlight;
  return `<aside class="community-spotlight">
    <figure>
      ${regionalImage(photo, {sizes: '(max-width: 650px) calc(100vw - 72px), 390px'})}
      <figcaption>${credit(photo)}</figcaption>
    </figure>
    <div><h2>${e(title)}</h2><p>${e(copy)}</p></div>
  </aside>`;
}
