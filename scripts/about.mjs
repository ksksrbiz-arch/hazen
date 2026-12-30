import {homeownerPath} from './homeowner-guide.mjs';
import {contact} from '../src/contact.js';
import {bradPhoto, bradPhotos} from './brad-photos.mjs';
import {experienceHighlights} from './broker-sources.mjs';

export function aboutStory({intro, portrait, breadcrumb, profiles, brokerageMark, licenseLookup, escape: e}) {
  return `<article class="brad-story">
    ${breadcrumb}
    <div class="brad-intro">
      <div class="brad-intro-copy">
        <h1>Hi, I’m Brad Hazen.</h1>
        ${experienceHighlights}
        <p class="brad-lead">${e(intro)}</p>
        <p>I built my home in Battle Ground, and I still fish the Columbia. When we talk about where you want to live, I’ll start with what you need from the property and where you spend your time.</p>
        <a class="brad-call" href="${contact.phoneHref}">Call me at ${contact.phone}</a>
      </div>
      ${portrait}
    </div>
    <section class="brad-credentials" id="broker-details" aria-labelledby="broker-details-heading">
      ${brokerageMark}
      <div><h2 id="broker-details-heading">My brokerage and credentials</h2>
      <p>I work with Realty Pro, Inc. You can find my real estate license by searching for Brad Hazen in Washington’s public records.</p>
      <a href="${licenseLookup}">Look up my Washington license</a></div>
    </section>
    <div class="brad-walk">
      <section>
        <h2>What I look for on acreage</h2>
        <p>On a showing, my county review and surveying experience helps me ask about access, utility records and where the usable ground is. If a boundary or a shared road raises a question, I can help you identify the right records or who to ask before you commit.</p>
        <a href="${homeownerPath}">Read my Battle Ground homeowner guide <span aria-hidden="true">→</span></a>
      </section>
      <section>
        <h2>How I prepare a property for sale</h2>
        <p>I start with a tour led by the owner. You know which improvements made the biggest difference and what a buyer might overlook. Together we decide what to photograph, which records to pull, and what to point out on a showing.</p>
        <a href="/sell/">Talk through a sale with me <span aria-hidden="true">→</span></a>
      </section>
    </div>
    <section class="brad-photo-story brad-home-story">
      ${bradPhoto('battle-ground-home')}
      <div><h2>The home I built in Battle Ground</h2><p>Building on acreage gave me a first-hand look at how much access, utilities and where you place a house matter. When we tour land, bring your plans for how you want to use it and we’ll look at those details together.</p><a href="/communities/battle-ground/#guide-section-4">Compare property details in Battle Ground →</a></div>
    </section>
    <section class="brad-home-gallery" aria-label="More of the Battle Ground home">
      ${bradPhotos(['battle-ground-back', 'battle-ground-shop'])}
    </section>
    <section class="brad-river">
      ${bradPhoto('salmon-closeup')}
      <div>
        <h2>Why there’s fishing on my real estate site.</h2>
        <p>I fish for Chinook on the Columbia and head offshore for albacore, halibut and lingcod. So if you tell me the next house needs room for your boat, I have a question for you. How long is your rig from the trailer tongue to the back of the motor?</p>
        <p>Bring that measurement to a showing. We can stand in the shop, look at the turn into the driveway and work out whether getting home from the river will be as easy as getting there.</p>
        <a href="/fishing-with-brad/">Explore the waters I fish <span aria-hidden="true">→</span></a>
        <a href="/homes-with-boat-storage/">Look at homes with a boat in mind <span aria-hidden="true">→</span></a>
      </div>
    </section>
    <section class="brad-reach">
      <h2>What’s on your mind?</h2>
      <p>You can call me about one address. Tell me what caught your eye, or what’s giving you pause. If you’re selling, tell me what you’d want the next owner to know.</p>
      <div><a class="brad-call" href="${contact.phoneHref}">${contact.phone}</a><a href="${contact.emailHref}">Email me</a><a href="/contact/#inquiry">Ask about a property</a></div>
    </section>
    <nav class="brad-profiles" aria-label="Brad’s public agent profiles"><span>My agent profiles</span>${profiles.map(item => `<a href="${e(item.url)}" target="_blank" rel="noopener noreferrer">${e(item.label)} <span aria-hidden="true">↗</span><span class="sr-only"> (opens in a new tab)</span></a>`).join('')}</nav>
  </article>`;
}
