import {homeownerPath} from './homeowner-guide.mjs';
import {inquiry} from './inquiry.mjs';

function buyGuide() {
  return `<section id="guide" class="service-notes"><div class="service-heading"><h2>Take one question to each showing.</h2><p>Before we get out of the car, finish this sentence together. “This place would work for me if…” Then let’s go look for the answer. If you’re still looking, <a class="service-text-link" href="/search/">browse current homes</a> and bring me one that catches your eye.</p></div>
    <dl class="service-rows"><div><dt>“I can get to work on time.”</dt><dd>Drive your usual route when you’d really leave. Include the school drop-off or the left turn onto the main road. A map’s mileage won’t tell you how that morning feels.</dd></div>
    <div><dt>“There’s room for my shop.”</dt><dd>Walk from the road to the spot you have in mind. Bring the footprint and door height. We can check the parcel records and ask planning about the intended use.</dd></div>
    <div><dt>“I can keep up with this place.”</dt><dd>Ask what the owner takes care of every season. A short driveway on city services comes with a different list than a shared lane, a well and a septic system.</dd></div></dl></section>
    <aside class="service-aside"><div><h2>I built my home in Battle Ground.</h2><p>Here’s how I’d walk a property with you, from the road to the drainfield.</p></div><a href="${homeownerPath}">Read my homeowner guide <span aria-hidden="true">→</span></a></aside>
`;
}
function sellGuide() {
  return `<section id="guide" class="service-notes"><div class="service-heading"><h2>Before you buy a gallon of paint.</h2><p>Tell me your move date and what you’re willing to take on. Then we can sort the work into three piles.</p></div>
    <dl class="service-rows"><div><dt>Show it</dt><dd>Clear a path to the features buyers came to see. If the shop is the draw, let them open the doors, see the power setup and understand how a trailer gets in.</dd></div>
    <div><dt>Document it</dt><dd>Find the roof invoice, the addition permit or the septic service record. A buyer who asks when something was done deserves a better answer than “a few years back.”</dd></div>
    <div><dt>Price it first</dt><dd>Before replacing counters or flooring for the next owner, bring me the quote. Let’s look at comparable sales, the time the job takes and what buyers will actually see.</dd></div></dl></section>
    <section id="seller-ready" class="service-aside"><div><h2>Bring what you have to our first walk.</h2><p>Your rough timeline, a short list of changes and any work you’re debating are plenty to begin. The checklist has a printable copy if you’d like to make notes.</p></div><div><a href="/seller-checklist/">Open the seller checklist →</a></div></section>
`;
}
function valueGuide() {
  return `<section id="guide" class="service-notes"><div class="service-heading"><h2>How I’d put a price range together.</h2><p>When we talk, ask me to show you why a sale belongs in the comparison. The useful part is seeing which differences could move the range.</p></div>
    <dl class="service-rows"><div><dt>Find the closest matches</dt><dd>I’d start with recent closed sales that a buyer for your place might also have considered. Location, layout, condition and usable land all matter. A house just down the street can still be a poor match.</dd></div>
    <div><dt>Look at what the photos miss</dt><dd>Tell me about updates, unfinished work, traffic, views or an outbuilding. On acreage, I’d want to understand access and how much of the land an owner can actually use.</dd></div>
    <div><dt>Talk through a range</dt><dd>We can look at what sold, what buyers can choose from today, and where the evidence is thin. If seeing the property could change my view, I’ll explain what I’d want to look at.</dd></div></dl></section>`;
}

export function serviceBody(page, {breadcrumb, faqs, credit, neighborhood, escape: e}) {
  const buyer = page.slug === 'buy',
    seller = page.slug === 'sell';
  const side = buyer
    ? `<figure class="service-photo"><img src="/assets/${e(neighborhood.file)}" width="780" height="500" alt="${e(neighborhood.caption)}" fetchpriority="high"><figcaption>${credit(neighborhood)}</figcaption></figure>`
    : seller
      ? `<figure class="service-photo"><img src="/assets/guide-home.webp" width="600" height="338" alt="Illustration of a landscaped home entrance" fetchpriority="high"><figcaption>Illustrated Northwest home entrance</figcaption></figure>`
      : `<aside class="service-example"><h2>Two homes. Same square footage.</h2><span>Example comparison</span><dl><div><dt>One sits on a corner</dt><dd>Updated throughout, with traffic along the side yard.</dd></div><div><dt>One sits on a quiet lane</dt><dd>Original finishes, with a detached shop out back.</dd></div></dl><p>Which one would a buyer for your home go see?</p></aside>`;
  return `<div class="service-page service-${page.slug}"><div class="service-wrap">${breadcrumb}<section class="service-hero"><div class="service-hero-copy"><p class="service-label">${e(page.service.label)}</p><h1>${e(page.title)}</h1><p class="service-lead">${e(page.intro)}</p><div class="service-actions"><a class="button" href="${page.service.primary[0]}">${e(page.service.primary[1])}</a></div></div>${side}</section>
  ${buyer ? buyGuide() : seller ? sellGuide() : valueGuide()}
  ${inquiry(buyer ? 'buy' : seller ? 'sell' : 'assessment')}${faqs(page)}
  </div></div>`;
}
