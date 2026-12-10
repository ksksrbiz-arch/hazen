import {homeownerPath} from './homeowner-guide.mjs';
import {contact} from '../src/contact.js';
import {bradPhoto} from './brad-photos.mjs';

export function aboutStory({intro, portrait, breadcrumb, profiles, brokerageMark, licenseLookup, escape: e}) {
  return `<article class="brad-story">
    ${breadcrumb}
    <div class="brad-intro">
      <div class="brad-intro-copy">
        <p class="brad-role">Real Estate Broker · Realty Pro, Inc.</p>
        <h1>Hi, I’m Brad Hazen.</h1>
        <p class="brad-lead">${e(intro)}</p>
        <p>If you’re weighing a home in Vancouver against a few acres near Battle Ground, tell me what an ordinary Tuesday looks like for you. Where do you need to be by eight? Who do you want to live closer to? That gives us a good place to start looking together.</p>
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
        <h2>Walk the driveway with me.</h2>
        <p>Say we’re looking at five acres and you point out the spot where you’d put a shop. I’d start right there with you. How would you get to it from the road? Where does the ground slope? What do the parcel records tell us, and what do we still need to ask the county?</p>
        <p>I spent more than 22 years as a Clark County review engineer, and I have more than 22 years of land surveying experience. That work shapes the questions I ask on a showing. If a fence line or a shared drive raises a question, I’ll help you figure out which record or professional can give you an answer.</p>
        <p>I built my own home in Battle Ground. Putting those questions to work on my own place is part of what I bring to a walk like this.</p>
        <a href="${homeownerPath}">Read my Battle Ground homeowner guide <span aria-hidden="true">→</span></a>
      </section>
      <section>
        <h2>If it’s your place we’re selling…</h2>
        <p>I’d like you to give me the tour. Show me where the afternoon light comes in, what you changed in the shop, or why you put a gate on that side of the property. You know things a buyer could walk right past.</p>
        <p>From there we can decide what belongs in the photos, which improvements have paperwork to go with them, and what a buyer will want to see in person. That’s where I’d start telling the story of your place.</p>
        <a href="/sell/">Talk through a sale with me <span aria-hidden="true">→</span></a>
      </section>
    </div>
    <section class="brad-photo-story brad-home-story">
      ${bradPhoto('battle-ground-home')}
      <div><h2>The home I built in Battle Ground</h2><p>Building on acreage gave me a first-hand look at how much access, utilities and where you place a house matter. When we tour land, bring your plans for how you want to use it and we’ll look at those details together.</p><a href="/communities/battle-ground/#guide-section-4">Compare property details in Battle Ground →</a></div>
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
