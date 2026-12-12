import {boatStoragePath} from './fishing.mjs';
import {homeownerPath} from './homeowner-guide.mjs';
import {inquiry} from './inquiry.mjs';

function buyGuide() {
  return `<section id="guide" class="service-notes"><div class="service-heading"><h2>What does this property need to do for you?</h2><p>At a showing, tell me the one thing this place has to get right. We can look for the answer together. If you’re still looking, <a class="service-text-link" href="/search/">browse current homes</a> and bring me one that catches your eye.</p></div>
    <dl class="service-rows"><div><dt>“I can get to work on time.”</dt><dd>Drive your usual route when you’d really leave. Include the school drop-off or the left turn onto the main road. A map’s mileage won’t tell you how that morning feels.</dd></div>
    <div><dt>“There’s room for my shop.”</dt><dd>Walk from the road to the spot you have in mind. Bring the footprint and door height. We can check the parcel records and ask planning about the intended use.</dd></div>
    <div><dt>“I can keep up with this place.”</dt><dd>Ask what the owner takes care of every season. A short driveway on city services comes with a different list than a shared lane, a well and a septic system.</dd></div></dl></section>
    <section id="homes-for-anglers" class="service-notes" aria-labelledby="homes-for-anglers-heading">
      <div class="service-heading"><h2 id="homes-for-anglers-heading">Homes for anglers</h2><p>I fish the Columbia and the Oregon coast. If you’re shopping with a boat in mind, bring the dimensions of the whole rig so we can judge the space on a showing.</p><p><a class="service-text-link" href="${boatStoragePath}">Read the boat and RV storage guide <span aria-hidden="true">→</span></a></p></div>
      <dl class="service-rows"><div><dt>Trailer access</dt><dd>Check the gate width, driveway grade and turning room before you count on backing in.</dd></div>
      <div><dt>Shop clearance</dt><dd>Measure the opening and usable depth with the trailer tongue, motor and tallest gear included.</dd></div>
      <div><dt>Storage and launch access</dt><dd>Ask about recorded restrictions on outdoor storage and drive the route to the ramp you expect to use.</dd></div></dl>
    </section>
    <aside class="service-aside"><div><h2>I built my home in Battle Ground.</h2><p>Here’s how I’d walk a property with you, from the road to the drainfield.</p></div><a href="${homeownerPath}">Read my homeowner guide <span aria-hidden="true">→</span></a></aside>
`;
}
function sellGuide() {
  return `<section id="guide" class="service-notes"><div class="service-heading"><h2>What will buyers remember after the showing?</h2><p>I’d start by walking the same route a buyer will take, from the driveway to the back door. That first walk tells us what to photograph, what to document and what can wait.</p></div>
    <dl class="service-rows"><div><dt>Show it</dt><dd>Clear a path to the features buyers came to see. If the shop is the draw, let them open the doors, see the power setup and understand how a trailer gets in.</dd></div>
    <div><dt>Document it</dt><dd>Find the roof invoice, the addition permit or the septic service record. A buyer who asks when something was done deserves a better answer than “a few years back.”</dd></div>
    <div><dt>Price it first</dt><dd>Before replacing counters or flooring for the next owner, bring me the quote. Let’s look at comparable sales, the time the job takes and what buyers will actually see.</dd></div></dl></section>
    <section id="seller-ready" class="service-aside"><div><h2>Bring what you have to our first walk.</h2><p>Your rough timeline, a short list of changes and any work you’re debating are plenty to begin. The checklist has a printable copy if you’d like to make notes.</p></div><div><a href="/seller-checklist/">Open the seller checklist →</a></div></section>
`;
}
function valueGuide() {
  return `<section id="guide" class="service-notes"><div class="service-heading"><h2>Which nearby sale tells us the most?</h2><p>I look at how closely a sale matches the way your property lives. A finished shop, road noise, or how much of the land is usable can make two places with the same square footage quite different.</p></div>
    <dl class="service-rows"><div><dt>Find the closest matches</dt><dd>I’d start with recent closed sales that a buyer for your place might also have considered. Location, layout, condition and usable land all matter. A house just down the street can still be a poor match.</dd></div>
    <div><dt>Look at what the photos miss</dt><dd>Tell me about updates, unfinished work, traffic, views or an outbuilding. On acreage, I’d want to understand access and how much of the land an owner can actually use.</dd></div>
    <div><dt>Talk through a range</dt><dd>We can look at what sold, what buyers can choose from today, and where the evidence is thin. If seeing the property could change my view, I’ll explain what I’d want to look at.</dd></div></dl></section>`;
}

export function serviceBody(page, {faqs, escape: e}) {
  const buyer = page.slug === 'buy',
    seller = page.slug === 'sell';
  const photo = page.socialPhoto;
  return `<div class="service-page service-${page.slug}">
    <section class="service-hero" aria-labelledby="service-title">
      <picture class="service-landscape">
        <source media="(max-width: 650px) and (orientation: portrait)" srcset="/assets/${e(page.service.mobilePhoto)}">
        <img src="/assets/${e(photo.file)}" width="${photo.width}" height="${photo.height}" alt="${e(photo.caption)}" fetchpriority="high" decoding="async">
      </picture>
      <div class="service-hero-copy">
        <p class="service-label">${e(page.service.label)}</p>
        <h1 id="service-title">${e(page.title)}</h1>
        <p class="service-lead">${e(page.intro)}</p>
        <div class="service-actions"><a class="button" href="${e(page.service.primary[0])}">${e(page.service.primary[1])} <span aria-hidden="true">→</span></a></div>
      </div>
    </section>
    <div class="service-wrap">
      <div class="service-caption"><span>${e(page.service.place)}</span><details><summary>Photo credit</summary><p><a href="${e(photo.source)}">${e(photo.author)}</a> · <a href="${e(photo.licenseUrl)}">${e(photo.license)}</a>. Cropped and resized for this page.</p></details></div>
      ${buyer ? buyGuide() : seller ? sellGuide() : valueGuide()}
      ${inquiry(buyer ? 'buy' : seller ? 'sell' : 'assessment')}${faqs(page)}
    </div></div>`;
}
