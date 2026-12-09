import test from 'node:test';
import assert from 'node:assert/strict';
import {fishingGuidePages, fishingPage} from '../scripts/fishing.mjs';
import {pageSeo, structuredData} from '../scripts/seo.mjs';

function graphFor(page, seo = pageSeo(page, page.intro)) {
  const markup = structuredData(page, seo);
  return JSON.parse(markup.slice(markup.indexOf('>') + 1, markup.lastIndexOf('</script>')))['@graph'];
}

test('the fishing collection identifies its three visible guide destinations', () => {
  const graph = graphFor(fishingPage);
  const collection = graph.find(item => item['@type'] === 'CollectionPage');
  const list = graph.find(item => item['@id'] === collection.mainEntity['@id']);
  assert.deepEqual(
    list.itemListElement.map(item => item.url),
    fishingGuidePages.filter(page => page.slug.startsWith('fishing-with-brad/')).map(page => pageSeo(page).url)
  );
});

test('each article describes its own topic, sources, publisher and credited lead photo', () => {
  for (const page of fishingGuidePages) {
    const seo = pageSeo(page, page.intro);
    const graph = graphFor(page, seo);
    const article = graph.find(item => item['@type'] === 'Article');
    const image = graph.find(item => item['@id'] === article.image['@id']);
    const website = graph.find(item => item['@type'] === 'WebSite');
    assert.equal(article.headline, page.title);
    assert.equal(article.dateModified, seo.lastModified);
    assert.deepEqual(article.publisher, website.publisher);
    assert.ok(article.citation.length >= 4);
    assert.equal(image.contentUrl, seo.image);
    assert.equal(image.license, page.guide.hero.licenseUrl);
    assert.equal(seo.openGraphType, 'article');
  }
});

test('the About page identifies Brad and uses his actual portrait for search and sharing', () => {
  const page = {slug: 'about', title: 'Meet Brad', intro: 'Meet Brad Hazen'};
  const seo = pageSeo(page, page.intro);
  const graph = graphFor(page, seo);
  const profile = graph.find(item => item['@type'] === 'ProfilePage');
  const brad = graph.find(item => item['@id'] === profile.mainEntity['@id']);
  assert.equal(brad.name, 'Brad Hazen');
  assert.equal(brad.image, seo.image);
  assert.match(seo.image, /brad-hazen-portrait-800\.webp$/);
});
