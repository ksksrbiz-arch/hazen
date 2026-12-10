import {bradPhotos} from './brad-photos.mjs';
import {guideContent, guideReviewDate} from './guide-content.mjs';

const dateFormat = new Intl.DateTimeFormat('en-US', {dateStyle: 'long', timeZone: 'UTC'});

export function editorialGuide(page, {escape: e, breadcrumb, credit}) {
  const guide = page.guide;
  const {hero, sections, questions} = guide;
  const propertyGuide = page.slug === 'homes-with-boat-storage';
  const date = guide.reviewedOn || guideReviewDate;
  const [jumpId, jumpLabel] =
    guide.jump ||
    (propertyGuide ? ['measure-the-rig', 'Start with the measurements'] : ['guide-start', 'Start planning your trip']);
  const related =
    guide.related ||
    Object.entries(guideContent)
      .map(([id, target]) => [id === 'homes-with-boat-storage' ? id : 'fishing-with-brad/' + id, target.title])
      .filter(([slug]) => slug !== page.slug)
      .map(([slug, title]) => [slug + '/', title]);

  const figure = (
    photo,
    heroImage = false
  ) => `<figure class="field-guide-photo${photo === hero && guide.byline ? ' guide-author-photo' : ''}">
    <img src="/assets/${e(photo.file)}" alt="${e(photo.caption)}" width="${photo.width}" height="${photo.height}" ${heroImage ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async">
    <figcaption>${photo.source ? credit(photo) : e(photo.caption)}</figcaption>
  </figure>`;

  const sectionLinks = links =>
    `<ul class="field-guide-source-links">${links
      .map(([label, url]) => `<li><a href="${e(url)}">${e(label)} <span aria-hidden="true">↗</span></a></li>`)
      .join('')}</ul>`;

  return `<article class="field-guide">
    <div class="guide-progress" aria-hidden="true" hidden><span></span></div>
    <section class="field-guide-hero">
      <div class="field-guide-hero-inner">
        <div class="field-guide-hero-copy">
          ${breadcrumb}
          <p class="field-guide-topic">${e(page.guideLabel)}</p>
          <h1>${e(guide.title)}</h1>
          <p class="field-guide-intro">${e(guide.intro)}</p>
          <p class="field-guide-byline"><a href="/about/">${e(guide.byline || 'Brad Hazen Real Estate')}</a> <span aria-hidden="true">·</span> Updated <time datetime="${date}">${dateFormat.format(new Date(date))}</time></p>
          <div class="guide-reading-actions"><a class="field-guide-jump" href="#${e(jumpId)}">${e(jumpLabel)} <span aria-hidden="true">↓</span></a>
          <button class="guide-theme-toggle" type="button" aria-pressed="false" hidden>Night reading</button></div>
        </div>
        ${figure(hero, true)}
      </div>
    </section>
    <div class="field-guide-wrap">
      <dl class="field-guide-facts" id="guide-start" aria-label="At a glance">
        ${guide.facts.map(([term, value]) => `<div><dt>${e(term)}</dt><dd>${e(value)}</dd></div>`).join('')}
      </dl>
      <div class="field-guide-layout">
        <nav class="field-guide-contents" id="guide-contents" aria-label="In this guide">
          <p>In this guide</p>
          <ul>${sections.map(section => `<li><a href="#${section.id}">${e(section.title)}</a></li>`).join('')}
          <li><a href="#common-questions">Common questions</a></li>
          ${related.length ? '<li><a href="#related-guides">Related guides</a></li>' : '<li><a href="#field-notes">Get my next field note</a></li>'}</ul>
        </nav>
        <div class="field-guide-reading">
          ${sections
            .map(
              ({
                id,
                title,
                paragraphs,
                graphic,
                photo,
                fieldPhotos,
                checklist,
                links
              }) => `<section id="${id}" class="field-guide-section">
                <h2>${e(title)}</h2>
                ${(paragraphs || []).map((paragraph, index) => `<p>${e(paragraph)}</p>${index === 0 && fieldPhotos ? bradPhotos(fieldPhotos) : ''}`).join('')}
                ${photo ? figure(photo) : ''}
                ${
                  graphic
                    ? `<figure class="field-guide-graphic">
                  <figcaption><strong>${e(graphic.title)}</strong>${graphic.caption ? `<span>${e(graphic.caption)}</span>` : ''}</figcaption>
                      ${
                        graphic.diagram === 'storage'
                          ? `<div class="field-guide-storage-sketch" aria-hidden="true">
                        <div class="field-guide-storage-opening"><span class="field-guide-storage-height">↕ Height</span><span class="field-guide-storage-width">↔ Width</span></div>
                        <div class="field-guide-storage-bay"><span>↔ Length</span></div>
                      </div>`
                          : ''
                      }
                      <dl>${graphic.items.map(([term, body]) => `<div><dt>${e(term)}</dt><dd>${e(body)}</dd></div>`).join('')}</dl>
                </figure>`
                    : ''
                }
                ${checklist ? `<ul class="field-guide-checklist">${checklist.map(item => `<li>${e(item)}</li>`).join('')}</ul>` : ''}
                ${links ? sectionLinks(links) : ''}
              </section>`
            )
            .join('')}
          <section id="common-questions" class="field-guide-questions field-guide-section">
            <h2>Common questions</h2>
            ${questions.map(([question, answer]) => `<div><h3>${e(question)}</h3><p>${e(answer)}</p></div>`).join('')}
          </section>
        </div>
      </div>
      ${
        related.length
          ? `<section id="related-guides" class="field-guide-related">
        <header class="guide-related-heading"><h2>Related guides</h2><a href="#guide-contents">Back to contents <span aria-hidden="true">↑</span></a></header>
        <div>${related.map(([slug, title]) => `<a href="/${e(slug)}">${e(title)} <span aria-hidden="true">→</span></a>`).join('')}</div>
      </section>`
          : ''
      }
      ${
        propertyGuide
          ? `<aside class="fishing-property field-guide-property">
        <div><h2>Have a property in mind?</h2><p>Share the listing and your rig’s dimensions with Brad when you’re ready to look.</p></div>
        <div class="fishing-property-links"><a href="/contact/#inquiry">Talk With Brad <span aria-hidden="true">→</span></a><a href="/search/">Search Properties <span aria-hidden="true">→</span></a></div>
      </aside>`
          : ''
      }
    </div>
  </article>`;
}
