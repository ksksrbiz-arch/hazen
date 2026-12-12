import {bradPhoto} from './brad-photos.mjs';
import {fishingTopics} from './fishing-topics.mjs';
import {guideContent} from './guide-content.mjs';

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
export const boatStoragePath = '/homes-with-boat-storage/';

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
    <div class="brad-photo-story">
      ${bradPhoto('buoy-10-salmon')}
      <div><h3>Salmon at the mouth of the Columbia</h3><p>Buoy 10 is one of the places I go for fall salmon. The choice of ramp and the stretch of water you plan to fish shape the whole day.</p><a href="${fishingPath}columbia-river-salmon/#river-reaches">Read the Columbia River salmon guide →</a></div>
    </div>
    ${guideCards}
    ${propertyBanner}
  </div>
</section>`;

export const fishingPage = {
  slug: 'fishing-with-brad',
  title: 'Fishing With Brad',
  intro:
    'I’m Brad Hazen, a Southwest Washington real estate broker and Pacific Northwest fisherman. Start here to plan a Columbia River salmon trip around Buoy 10, compare Westport and Ilwaco for albacore, or look up coastal halibut and lingcod rules.',
  socialPhoto: fishingPhoto,
  sections: [],
  customBody: `<section class="fishing-content" aria-labelledby="fishing-guides-title">
    <div class="brad-photo-story">
      ${bradPhoto('buoy-10-marina')}
      <div><h2>From the Columbia to the Pacific</h2><p>I’ve fished Buoy 10 for fall salmon in my Stabicraft 2250 SC and taken my 20-foot Duckworth out below Bonneville Dam. When I head offshore, the launch, weather and what we’re after change the plan entirely.</p><a href="${fishingPath}columbia-river-salmon/#launch-planning">See how to pick a launch →</a></div>
    </div>
    <h2 id="fishing-guides-title">Start with a fishing guide</h2>
    ${guideCards}
    <div class="brad-photo-story">
      ${bradPhoto('newport-halibut-side')}
      <div><h2>Offshore for halibut</h2><p>One of my trips out of Newport took me about 25 miles offshore. If you’re planning your own, start by checking the marine area and the rules for the date you’ll be on the water.</p><a href="${fishingPath}halibut-and-lingcod/#trip-checklist">Use the coastal trip checklist →</a></div>
    </div>
    ${propertyBanner}
  </section>`
};

export const fishingGuidePages = Object.entries(guideContent).map(([id, content]) => {
  const topic = fishingTopics.find(item => item.id === id);
  const propertyGuide = id === 'homes-with-boat-storage';
  const guide = {
    ...content,
    sections: content.sections.map(section =>
      section.id === topic?.photoSection ? {...section, photo: topic.photo} : section
    )
  };
  return {
    slug: propertyGuide ? id : `fishing-with-brad/${id}`,
    title: guide.title,
    intro: guide.intro,
    socialPhoto: guide.hero,
    guideLabel: topic?.label || 'Southwest Washington Property Guide',
    guide
  };
});
