# Search visibility and measurement

## Dedicated Google resources

- Google account: skdev@1commercesolutions.com.
- GA4 account 414213912; property 561690146; web stream 16238648656; measurement ID `G-QSEE7DZFHP`.
- GTM account 6401294415; container 284423131 / `GTM-WG4QVGN8`. Version 2 published October 30, 2026.
- Seven event-scoped custom dimensions: listing_owner, listing_id, search_scope, action, placement, form_type, page_type. Event retention set to 14 months; Google says changes take effect after 24 hours.
- Search Console domain property `sc-domain:bradhazen.com` verified with the existing apex TXT record. Keep that verification record.
- Sitemap submitted successfully; 21 URLs discovered. The domain property is linked to the Brad web stream in GA4. Homepage live inspection said indexable, but an indexing request encountered a reCAPTCHA connection failure. Submission does not guarantee indexing.

## What is measured

`src/analytics.js` loads GTM by default on the exact production origin (Keith's decision, 2026-12-22; before that GA was opt-in and recorded almost nothing). First-time visitors see a notice with OK and No thanks; No thanks clears `_ga` cookies, reloads and keeps GA off for 180 days. Preview, widgets, Studio, API, media and legacy property pages do not initialize analytics. Global Privacy Control keeps GA off, including when Cookie choices is reopened. Remembered choices require an explicit boolean and a valid timestamp within the previous 180 days; anything else falls back to the default (on, notice shown). Footer Cookie choices allows changes; choice expires after 180 days.

Events cover page views, scroll milestones, visible engagement time, navigation, phone/email clicks, inquiry starts/validation/draft preparation/copy/edit, downloads/printing, guided steps, checklists, photo plans, community comparisons, FAQs and property search/results/detail clicks. Email draft preparation is never reported as a submitted lead. No visitor form values or worksheet notes enter the data layer. Page URLs use canonical paths without queries; referrers use origins only. Google advertising and automatic user-data detection are disabled.

Search dimensions are independent:

- `search_scope`: `brad` for the agent-filtered gallery; `all_listings` for the wider search.
- `listing_owner`: `brad`, `other_agent`, or `unknown`. The search callback uses the current record's `listingAgent.id`, matching Brad's verified numeric ID 24820243. Missing identity is unknown. This field was verified in a live provider response October 30. This identifies the primary listing agent, not a secondary co-agent or CRM lead owner.
- `listing_id`: public numeric Ylopo property ID, including separate IDs for the grouped land/commercial links.

Widget measurement uses the existing provider callback and bounded postMessage events; no additional inventory request, scraping or synchronization. Parent code accepts messages only from the actual current widget iframe windows. Interactions after a visitor chooses No thanks are not recorded.

## GTM configuration

Reviewed import: `docs/analytics/gtm-container.json`; generator: `scripts/analytics-container.mjs`. The base tag fires on `brad_analytics_ready`, then the approved interaction tag forwards the allowlisted events and fields. Both triggers restrict hostnames to bradhazen.com and bradhazen.realtypronw.net. Automatic event detection and user-provided-data capabilities are disabled to avoid duplicate or misleading form events. Explicit page views prevent double counting.

`inquiry_submitted` (server-confirmed form send, `form_type` only) was added to the allowlist and `docs/analytics/gtm-container.json` on 2026-12-21. The container JSON is only a reviewed import: the live GTM container does not forward the event, and GA4 does not mark it a key event, until Keith imports/publishes it and marks it in GA.

Analytics CSP allowances apply only to production public responses; private/editor responses keep the strict original policy. No inline executable JavaScript or eval allowance was added.

## Cloudflare Web Analytics

Cloudflare injects its cookieless Web Analytics beacon (`static.cloudflareinsights.com/beacon.min.js`) into production HTML; it reports to `https://cloudflareinsights.com/cdn-cgi/rum` (checked in the browser network log on 2026-12-22). Until that date the site CSP blocked the beacon on every page, so Cloudflare recorded no visits. `analyticsCsp` (public production pages only) now adds the beacon host to `script-src` and the report host to `connect-src`. Private pages keep the strict policy, so the beacon stays blocked there. This count needs no consent and is the closest number to total visits; GA4 counts visitors who have not chosen No thanks and do not send Global Privacy Control.

## Realty Pro boundary

Cross-domain configuration includes exactly bradhazen.com and bradhazen.realtypronw.net. This is preparation, not proof that the provider website is tagged. Brad's available Stars account exposes marketing and profile tools, but no search-subdomain code setting. The branded website edit link opens Realty Pro's Squarespace/Okta login, not an accessible search-subdomain editor. Do not alter brokerage-wide tracking or claim subdomain events are live.

Provider installation requirements are in `docs/analytics/YLOPO-TRACKING-HANDOFF.md`. A tag on the parent site cannot observe provider page views, registrations or CRM outcomes. Sandboxed widget links need a verified provider-supported cross-domain handoff; do not promise stitched sessions just because the two domains are configured. No email or test lead was sent by this measurement setup.

## Checks and primary references

Use `npm run verify`, `npm run check:runtime` and browser analytics/search/gallery checks. Verify live GA collect responses and Realtime after release. Consent and ad blockers mean coverage is not every visitor. Custom dimensions can take time to appear in standard reports.

- https://support.google.com/analytics/answer/6366371
- https://support.google.com/analytics/answer/10071811
- https://developers.google.com/search/docs/appearance/ai-features

## Production evidence — October 30

PR #26 merged as `af42392`; deployment `ae54ce76-8d79-4e14-a4d0-7fb9b1cb75a0` succeeded. Google returned HTTP 204 for page_view, property_search/search_results, and listing_click with other_agent/all_listings (271604944) and brad/brad (210989090). GA4 Realtime displayed the verification visit and search events. These were developer checks, not customer leads. Consent/revocation, iframe-source validation and exclusions passed automated tests; a 320px consent-panel check passed separately. No physical-device or provider-domain session stitching was verified.
