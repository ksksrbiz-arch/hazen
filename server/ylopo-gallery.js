import {listingCardClient} from '../src/listing-card-client.js';
import {listingAnalyticsClient} from '../src/listing-analytics.js';
// Verified against Ylopo listing attribution and positive/negative controls, 2026-10-29.
// HAZENB is not this ID. Omitting propertyTypes reinstates residential defaults and hides Brad's land.
export const bradGallerySearch = {featured: 't', agentId: 24820243, propertyTypes: [], limit: 6};
export const galleryMarkup = `<div class="listing-experience"><div class="listing-toolbar"><p><span class="listing-provider-dot" aria-hidden="true"></span>Property details from Realty Pro</p><a href="/contact/#inquiry">Ask Brad about a property <span aria-hidden="true">↗</span></a></div><p class="listing-load-status" role="status" data-gallery-status hidden>Loading Brad’s listings…</p><button type="button" class="gallery-retry" data-gallery-retry hidden>Try loading listings again</button><div class="gallery-placeholder" data-gallery-placeholder hidden aria-hidden="true"><div></div><div></div></div><iframe class="brad-listings-frame" src="/listing-widget/" title="Brad Hazen listings from Realty Pro" loading="lazy" sandbox="allow-scripts allow-popups allow-popups-to-escape-sandbox"></iframe><div class="listing-footnote"><p><a href="https://bradhazen.realtypronw.net/">Open Brad’s Realty Pro site</a> for current property details. Listing card links open in a new tab.</p><details><summary>Having trouble viewing the listings?</summary><p>Open a listing directly: <a href="https://bradhazen.realtypronw.net/search/detail/210989090">East Yacolt Road · MLS 24202394</a> or <a href="https://bradhazen.realtypronw.net/search/detail/205684283">NE Hazen Avenue · MLS 24434415</a>.</p></details><noscript><p>The gallery requires JavaScript. Open a listing directly using the links under “Having trouble viewing the listings?” above.</p></noscript></div></div>`;
export const widgetStyle = `
*{box-sizing:border-box}body{margin:0;padding:8px;font:16px/1.5 system-ui;background:#f7f8f5;color:#172e33}a{color:#173f47}h1{font:600 16px system-ui;margin:4px 0 18px;color:#526269}
.YLOPO-widget .widget-gallery-container{display:grid!important;grid-template-columns:repeat(2,minmax(0,1fr));gap:24px}
.YLOPO-widget .grid-view-item[hidden]{display:none!important}
.YLOPO-widget .grid-view-item{width:auto!important;float:none!important;padding:0!important;margin:0!important}
.YLOPO-widget .gallery-card-b,.YLOPO-widget .gallery-card-b-main-card{width:100%!important;height:auto!important;min-height:0!important}.YLOPO-widget .gallery-card-b-details-container{height:auto!important;min-height:0!important}.YLOPO-widget .gallery-card-b{border:1px solid #dce3df!important;border-radius:14px;overflow:hidden;background:#fff;box-shadow:0 8px 22px #142f3510}
.YLOPO-widget .gallery-card-b-image-container{height:260px!important;width:100%!important}
/* Same photo sizing the search widget already uses; without it Ylopo keeps a ~310px desktop photo inside a wider card. */
.YLOPO-widget .gallery-card-b-image-container>div{width:100%!important}.YLOPO-widget .gallery-card-b-image-container>a{display:block;height:100%}
.YLOPO-widget .gallery-card-b-image-container img{object-fit:cover;width:100%!important}
.YLOPO-widget .listing-image-with-map-image-layout,.YLOPO-widget .listin-image-with-map-compliance-bin,.YLOPO-widget .full-background-img,.YLOPO-widget .full-background-img .img{width:100%!important;height:100%!important}
.YLOPO-widget .info-block[data-zero-value]{display:none!important}
.YLOPO-widget .gallery-card-b-address-block{padding:20px 16px 12px!important;font:600 23px/1.35 system-ui!important;text-align:left}
.YLOPO-widget .locality{font:400 15px/1.6 system-ui!important;color:#526269}
.YLOPO-widget .locality span{color:#526269!important}
.YLOPO-widget .summary-info{padding:10px 16px!important;font-family:system-ui!important}
.YLOPO-widget .info-block{font-size:16px!important}.YLOPO-widget .info-block .label{color:#526269!important;font-size:12px!important}
.YLOPO-widget .gallery-card-b-generate-sort-block{padding:12px!important;font:14px system-ui!important}
.YLOPO-widget .idx-compliance{display:flex!important;align-items:center;justify-content:center;gap:14px;padding:14px!important;font:14px system-ui!important;border-top:1px solid #e5e9e6}
.YLOPO-widget .idx-compliance img{width:90px!important;max-width:90px!important;height:auto!important;object-fit:contain}
body .YLOPO-widget a.gallery-detail-link{display:block;padding:15px 20px;background:#173f47;color:white!important;text-decoration:none;font-weight:600;text-align:center}body .YLOPO-widget a.gallery-detail-link:hover{background:#27565f}a:focus-visible,button:focus-visible{outline:3px solid #967323;outline-offset:-4px}
.YLOPO-widget .gallery-card-b:focus-within{box-shadow:0 0 0 2px #427568,0 8px 22px #142f3518}
@media(hover:hover) and (pointer:fine){.YLOPO-widget .gallery-card-b:hover{border-color:#8fa99c!important;box-shadow:0 10px 25px #142f351e}}
@media(prefers-reduced-motion:no-preference){.YLOPO-widget .gallery-card-b{transition:box-shadow 180ms ease,border-color 180ms ease}}
@media(max-width:620px){.YLOPO-widget .widget-gallery-container{grid-template-columns:1fr;gap:20px}.YLOPO-widget .gallery-card-b-image-container{height:230px!important}}
`;
const widgetClient = `
${listingAnalyticsClient}
${listingCardClient}
window.YLOPO_WIDGETS={domain:'bradhazen.realtypronw.net',openInNewTab:true};
let ready=false,empty=false,lastMessage='',resizePending=false;
const send=(state)=>{const height=document.body.offsetHeight+16;const key=state+':'+height;if(key===lastMessage)return;lastMessage=key;parent.postMessage({type:'brad-listing-gallery',height,state},'*');};
new ResizeObserver(()=>{if(resizePending)return;resizePending=true;requestAnimationFrame(()=>{resizePending=false;send(empty?'empty':ready?'ready':'loading');});}).observe(document.body);
window.YLOPO_WIDGETS.widgetOnloadCallback=(type,listings)=>{if(type==='listings' && Array.isArray(listings) && !listings.length){ready=true;empty=true;send('empty');}};
new MutationObserver(()=>{
 const cards=[...document.querySelectorAll('.grid-view-item')];
 cards.forEach(decorateListingCard);
 // Group only this verified cross-listed property; never infer identity from photos or addresses.
 const findCard=id=>cards.find(card=>[...card.querySelectorAll('a[href]')].some(a=>new URL(a.href).pathname==='/search/detail/'+id));
 const land=findCard('210989090'),commercial=findCard('210973857');
 if(commercial)commercial.hidden=Boolean(land);
 if(land){
  const primary=land.querySelector('.gallery-detail-link');
  let alternate=land.querySelector('[data-commercial-details]');
  if(commercial && primary){
   if(primary.textContent!=='Land listing details ↗')primary.textContent='Land listing details ↗';
   primary.setAttribute('aria-label','Land listing details ↗ for East Yacolt Road (opens in a new tab)');
   if(!alternate){alternate=document.createElement('a');alternate.className='gallery-detail-link';alternate.target='_blank';alternate.rel='noopener';alternate.dataset.commercialDetails='';alternate.textContent='Commercial listing details ↗';alternate.setAttribute('aria-label','Commercial listing details ↗ for East Yacolt Road (opens in a new tab)');land.querySelector('.gallery-card-b').append(alternate);}
   alternate.href=commercial.querySelector('a[href]').href;
  }else{
   if(alternate)alternate.remove();
   if(primary && primary.textContent!=='View property details ↗'){primary.textContent='View property details ↗';decorateListingCard(land);}
  }
 }
 if(cards.length && (!ready || empty)){ready=true;empty=false;send('ready');}
}).observe(document.querySelector('.YLOPO_resultsWidget'),{childList:true,subtree:true});
setTimeout(()=>{if(!ready)send('unavailable');},15000);
document.addEventListener('click',function(event){const link=event.target.closest('a[href]');if(link && new URL(link.href).hostname==='bradhazen.realtypronw.net'){const details=listingClickDetails(link.href,true);if(details)measureListing('listing_click',details);link.target='_blank';link.rel='noopener';event.stopImmediatePropagation();}},true);
`;
export function galleryResponse() {
  return new Response(
    `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex,nofollow"><title>Brad Hazen listings</title><link rel="preconnect" href="https://bradhazen.realtypronw.net"><link rel="dns-prefetch" href="https://portal.ylopo.com"><style>${widgetStyle}</style></head><body><h1 style="font-size:18px">Featured properties</h1><div class="YLOPO_resultsWidget" data-search='${JSON.stringify(bradGallerySearch)}'></div><script>${widgetClient}</script><script defer src="https://bradhazen.realtypronw.net/build/js/widgets-1.0.0.js"></script></body></html>`,
    {
      headers: {
        'Content-Type': 'text/html; charset=utf-8',
        'X-Robots-Tag': 'noindex, nofollow',
        'X-Frame-Options': 'SAMEORIGIN',
        'X-Content-Type-Options': 'nosniff',
        'Cache-Control': 'no-store',
        'Referrer-Policy': 'strict-origin-when-cross-origin',
        'Content-Security-Policy':
          "default-src 'none'; script-src 'unsafe-inline' https://bradhazen.realtypronw.net https://portal.ylopo.com/api/1.0/widget/content https://portal.ylopo.com/api/1.0/listings https://ajax.googleapis.com/ajax/libs/webfont/1.6.26/webfont.js; style-src 'unsafe-inline' https://bradhazen.realtypronw.net https://fonts.googleapis.com; img-src https: data:; font-src https://bradhazen.realtypronw.net https://d2hnwe88wt837l.cloudfront.net https://fonts.gstatic.com data:; connect-src https://bradhazen.realtypronw.net; object-src 'none'; base-uri 'none'; form-action 'none'; frame-ancestors 'self'; upgrade-insecure-requests"
      }
    }
  );
}
