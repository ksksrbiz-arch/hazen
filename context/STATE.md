# State — updated December 24, 2026

Current implementation and last verified release facts. Historical passes belong in `CHANGELOG.md`, not as competing instructions here. External account status below is the last verified state, not a live mailbox or dashboard check.


## Visual refresh — December 24

Keith picked the middle-ground mockup. Built: self-hosted Source Serif 4 and Source Sans 3 (Montserrat and Georgia retired), square-cornered buttons, a full-width homepage hero, photo cards for Buy, Sell and Home value, an unboxed broker section, a full-width closing offer that shows Brad's boat photo uncropped, and full-width inner-page headers. Overrides live in `src/refresh.css`, loaded last. Open: larger originals of Brad's photos would sharpen the big placements. The Sell card shows Brad's own home, labeled as not a listing.

## Experience cards — December 24

The homepage and About page show three profile cards from `scripts/broker-sources.mjs`: 27 years as a real estate broker (supplied by Keith; carries the Realty Pro, Inc. link), then 22+ years each of Clark County review engineering and land surveying. The cards replace the separate "Real Estate Broker · Realty Pro, Inc." line. The 27 is a fixed figure and will not advance on its own.

## No AI scenery on public pages — December 12

Ramey Gardner's review (via Brad, December 11) asked for real photos in place of AI illustration. Every inner page header now uses the credited CC0 Columbia River sunrise with its credit, and the "Still have questions?" banner uses the public-domain Columbia Gorge evening photo. The seller marketing page shows Brad's Battle Ground home, labeled as not a current listing. Pages without their own photo share the sunrise in link previews. No generated image renders on any public page; the generated files remain in `src/assets/` as unused history. The footer no longer says "Design preview". (Direct inquiry delivery later went live on December 21; see the Inquiry delivery bullet below.) The last hypothetical in the Battle Ground homeowner guide is now a plain instruction.

## Guides & Tools card photography

All ten cards on the resource hub use distinct photos matched to their topics. The Battle Ground and boat-storage cards use Brad’s supplied images, Communities shows the Vancouver waterfront, and the featured-properties card identifies its image as an example. Photo credits appear below the guides and filters act on the same cards.

## December 12 health check

Featured listing photos now fill each card on desktop, using the same provider image rules the search widget already had; before this they stayed about 310px wide inside wider cards. Land and commercial cards in both widgets hide beds, baths and square feet when the provider reports 0, and keep the price. The site's business node is now `RealEstateAgent` (an Organization subtype) with the published phone, portrait, Realty Pro as parent organization and Clark County as the area served. No founding claim, office address or license number is in structured data until confirmed. Wrangler was updated to clear a development-only `ws` advisory; production dependencies had none.

## December 12 meeting follow-up

The homepage and About page highlight the two independently confirmed experience durations and link to the brokerage and public license lookup. The two featured listing embeds rendered East Yacolt Road and NE Hazen Avenue in a live browser. The review branch also puts a direct link to Brad’s Realty Pro site outside both embeds so it is available during loading or provider outages.

The review branch uses Brad’s Battle Ground home photo in the homepage seller section, clarifies how Brad’s county review and surveying experience informs his real estate work, and adds a Buy page section on boat access, shop clearance, storage and launch access. The homepage already has adjacent Search Properties and Explore Fishing Guides actions. Closed sales, client stories, testimonials, transaction count and the license number still need confirmed inputs. (Inquiry forms prepared email drafts at this point; direct delivery went live on December 21, see below.)

## Community guide photography

The Vancouver, Camas and Battle Ground guides add the Marshall House, Lacamas Lake Trail and Cedar Creek Grist Mill, respectively. All six community cards and guide photos have smaller WebP variants. Each new image carries its photographer, license and source credit.

## Brad’s fishing and acreage photos — December 9

Keith approved merging PR #42 to main. The update adds 12 photos supplied by Brad across eight pages. The homepage and fishing hub show his Buoy 10 and Newport trips. His boat photos illustrate the storage guide. The About page, Battle Ground community guide and homeowner guide show the home he built. Images are optimized WebP derivatives with embedded metadata removed.

## Homeowner guide, service pages and newsletter release

Keith confirmed Brad built his own home in Battle Ground. The guide pairs that fact with documented county review and land surveying experience. Construction dates, costs, contractors and anecdotes have not been supplied. Buy, Sell and Home Value now open on distinct full-bleed local photographs with separate mobile compositions and one inquiry action. Keith approved PR #41 for production. The Field Notes signup uses its own production database, with separate preview storage. See `context/references/newsletter.md` for the release and mailing steps.

## Brokerage wordmark release

PR #40 pairs Brad’s name with the gold Realty Pro, Inc. artwork shown on his supplied business card. The shared header and footer carry the mark. About links to the state broker lookup and listings retain MLS attribution near the results. Keith approved the reviewed design for release to main.

## Realty redesign release — December 9

- PR #38 releases the reviewed homepage, first-person About page, responsive community and fishing cards, and tighter listings and contact sections. The four long guides offer night reading, section highlighting and reading progress. Interactive cards support keyboard focus and reduced motion.
- The release includes both browser QA repairs. The photo-guide introduction and listing locations have higher text contrast, and property links include their visible text and address in their accessible names.
- On review build `5aef097`, all 148 unit tests and 119 browser tests passed. Chromium, Firefox and WebKit covered 31 public routes at six viewport sizes. The preview briefly rate-limited concurrent checks. Each affected route passed its paced retest. Physical-device, manual screen-reader and signed-in Studio acceptance are still open. Inquiry forms prepare email drafts.

The trust and feedback update links Realty Pro, RMLS and Washington’s public license lookup from the homepage, About, listings and search. The badges use descriptive text. Official logo files and Brad’s confirmed license number remain open. Search distinguishes unapplied filters. Checklist resets can be undone until the next edit and inquiries confirm a successful clipboard copy on the button.

## Search visibility release — December 9

- Crawled the live sitemap before changes. All 26 entries returned HTTP 200 at their canonical URLs with indexing allowed. Preview robots disallowed crawling.
- PR #37 improved descriptions for buyer, seller, search, community and fishing pages. It identifies Brad’s profile and portrait, ties field guide articles to credited images and sources, and connects the fishing guide collection and related buyer resources with crawlable links.
- Production marketing pages allow large image previews. The sitemap supplies last-modified dates for the four field guides using their displayed update date. No crawler permissions, tracking or search-account configuration changed. Current index coverage, rankings, impressions and AI citations have not been verified.

## Fishing With Brad production release — December 9

- PR #36 merged to main at `30488f5`. The live homepage leads with a fishing-guide button and an illustrated Fishing With Brad section above the broker profile. The fishing hub and homepage lead to separate guides on Columbia River salmon, Pacific albacore, and coastal halibut and lingcod. A property banner links to the boat and RV storage guide and community guides. Verified the homepage, hub and four guides return HTTP 200, permit indexing and appear in the production sitemap.
- The site uses a credited Columbia River sunrise and credited regional and fisheries photography. Brad’s own boat and catch photos and dated fishing reports are still needed. Brad’s closing offer (a free salmon fishing trip with every closed transaction, his exact wording) is live sitewide. Keith directed the merge on 2026-12-21 before brokerage and regulatory review was confirmed, so that review is still open and must be recorded in context/references/closing-offer.md.
- The three fishing guides and boat-storage guide now have dedicated editorial layouts with linked contents, field checklists, original comparison graphics, credited photos and section-level official sources. Fishing coverage includes launch geography, species identification, current regulations and safe trip planning. The property guide covers approach geometry, shop clearance, parcel records and public launches. The four articles carry unique descriptions, canonical URLs, breadcrumb and Article markup, and relevant internal links.
- Inquiry delivery (live 2026-12-21, PR #49, `main` at `7a32728`): forms POST to `/api/inquiry`, which stores each inquiry in D1 (`inquiries`, production `NEWSLETTER_DB`) and emails `b.hazen@hotmail.com` from `website@bradhazen.com` through Cloudflare Email Service. If sending is unavailable the visitor gets the email-draft fallback; the page claims "sent" only on server confirmation. Sending domain onboarded, Brad's destination verified, migration applied, `CF_ACCOUNT_ID`, `INQUIRY_FROM` and the `INQUIRY_EMAIL_TOKEN` secret set in Pages. Two labelled live tests were sent and both rows show `delivery = 'sent'`; arrival in Brad's inbox is not confirmed by a person. GTM Version 3 publishes `inquiry_submitted`; starring it as a GA4 key event is pending until GA lists the event. No CRM (Follow Up Boss) record is created. Review non-`sent` rows weekly (query in `context/references/inquiry.md`).
- Inquiry spam check (live 2026-12-21, PR #51, `main` at `fb24478`): Cloudflare Turnstile is on, with `TURNSTILE_SITE_KEY` and `TURNSTILE_SECRET` set in Pages production, alongside the honeypot, same-origin check and rate limit. The production `inquiries` table holds two labelled test rows, both `delivery = 'sent'`, none failed (checked 2026-12-21). See `context/references/inquiry.md`.
- Google Business Profile (created 2026-12-21, owned by Keith for now, transfers to Brad later): service-area profile "Brad Hazen", Real estate agent, eight service areas, (360) 921-9484, bradhazen.com, address hidden. Verification video submitted; status "Processing", Google says up to 5 days. Not publicly visible until verified; hours, photos, services review and the appointment link wait on verification. The structured data `areaServed` matches the profile. See `context/references/gbp.md`.

## Live release

- Listing loading: near-viewport parent watchdog covers blocked frame loads; stable placeholders, retry, offline recovery and empty-result messaging replace indefinite loading. Provider resize messages are deduplicated and animation-frame batched. Featured and search detail links use native new-tab anchors with noopener.

- November 1 user-confirmed profile copy states over 22 years as a Clark County review engineer and over 22 years of land surveying experience, separately, on the homepage and About cards.

- The homepage includes Brad’s portrait, his professional background and direct contact links. The About page expands on his work in Clark County and his time on the water.

- Production: https://bradhazen.com/; Pages project `hazen`, main branch. Preview hostname https://hazen-ci5.pages.dev/ stays noindex. HTTP/www redirect to HTTPS apex with path/query preserved. Domain activation authorized October 29.
- PR #19: on-site filtered search at `/search/`, isolated `/search-widget/`, details/maps/accounts on Brad's Ylopo subdomain. Live city/type/price/bedroom/more/empty/reset/mobile checks passed.
- Automatic featured gallery uses `{featured:'t', agentId:24820243, propertyTypes:[], limit:6}`. Numeric agent ID is not RMLS `HAZENB`. Live provider data loads on visits; no scraping/import/scheduled sync.
- PR #20: verified Yacolt provider IDs `210989090` (land, MLS 24202394) and `210973857` (commercial, MLS 24397685) share one featured card with both links. Either remains visible independently if its counterpart disappears. Homepage and `/brads-listings/` verified live with two visible property cards, including NE Hazen Avenue. Do not assume all future duplicate-looking records represent the same property.
- PR #21: guided buyer/seller steps, progress/review/print behavior, selectable photo plan, and real licensed local photographs for all six community cards/guides. Sources, dates, authors and licenses: `src/community-photos.json`. Some photos are older; dates are disclosed. Other scenic imagery remains illustrative.
- PR #22 / merge `2d3f3f9`: polished two-page seller PDF, blank download plus browser-generated filled PDF preserving checks and appending notes. Verified live PDF response, download and extracted notes. Buyer download was subsequently upgraded to the same PDF experience. Preparation entries are page-only, not saved or sent.
- Footer includes a subtle accessible “Built by 1commerce” badge linking to https://1commercesolutions.com in a new tab.
- Legacy D1 `/properties/` pages and Studio remain available but are not the featured inventory source. Main navigation and resource links use the Ylopo gallery.
- Public marketing pages are indexable on production only; widgets, legacy property routes, private routes and empty testimonials remain excluded. Three full article drafts (acreage research, community comparison and seller preparation) are ready in docs/editorial/FIRST-THREE-ARTICLES-2026-10-30.md with sources and Brad review questions. Blog drafts are unapproved/unpublished; no blog routes/nav are generated yet.

## Unresolved integration and handoff

- Analytics is live via PR #26 / merge `af42392`: GA4 `G-QSEE7DZFHP`, GTM `GTM-WG4QVGN8` version 2. Production deployment `ae54ce76-8d79-4e14-a4d0-7fb9b1cb75a0` succeeded. Live page/search/results and listing-click requests returned Google HTTP 204; Realtime showed the test session. Both Brad (210989090) and other-agent (271604944) clicks carried the correct independent scope/owner fields. Seven custom dimensions and 14-month event retention are configured; Search Console is linked. Event definitions and limits: `context/references/analytics.md`. Realty Pro subdomain code installation remains unavailable in Brad's exposed account controls; exact-domain Google configuration alone is not installation. Provider handoff prepared, not sent.
- December 22 analytics check: GA4 collection works for visitors who choose Allow analytics (Keith's Chrome: `page_view` returned 204; Realtime counted it). GA showed 4 users and 90 views for Nov 24–Dec 21, with no views Dec 14–20; those days had no consenting visitors, not a broken tag. Cloudflare Web Analytics (auto-injected, cookieless) had been blocked by the site CSP on every page, so it counted nothing; the public-page CSP now allows the beacon (`https://static.cloudflareinsights.com`) and its report endpoint (`https://cloudflareinsights.com`), and the privacy page says so. Same day, on Keith's choice, GA became on by default: first visits show a notice with OK / No thanks, No thanks or Global Privacy Control keep it off, and the privacy page says so.
- Search Console domain verification and sitemap submission succeeded (21 discovered URLs). Homepage live test passed indexability; the manual indexing request hit a reCAPTCHA connection failure. Do not report indexed or queued without new evidence.

- Custom forms try `/api/inquiry` first and fall back to an email draft the visitor sends; they claim "sent" only on server confirmation. No FUB creation is configured.
- FUB access, exact Brad user mapping and an end-to-end test remain pending. Ylopo confirmed new registrations/inquiries on Brad's subdomain go to Brad, but existing contacts retain their CRM owner; do not promise all leads go to Brad. Check automatic messages before any authorized test.
- Last email reviewed: Ylopo Support October 30, 10:28 a.m. Pacific says embedding its search site on bradhazen.com is outside its RMLS/NWMLS agreement and would require a separate MLS agreement/import solution. This is not approval for the currently functioning external widgets. A follow-up was sent October 30 from skdev@1commerce.online with the exact live widget configuration, external-site documentation and comparable sites, requesting written permission, required agreements/fees and attribution review. Exact setup approval remained unanswered at that check. User asked to continue backend work for now; integration left unchanged.
- Direct RMLS Broker Specific feed is on hold while using Ylopo. It is not configured or billed by this repo. A working widget is not proof of contractual approval or CRM assignment.
- Secondary co-listing matching, future inventory/status transitions and more than six featured records are not fully verified.
- Brad's exact blog wording/approval, final bio/license/brokerage assets/disclosures, commercial maintenance agreement, operating responsibilities, signed-in editor check on the custom domain, physical-device and physical-print acceptance remain to be completed as applicable. Technical launch is already authorized; do not revert it to preview because handoff items remain.

## Backend audit — October 30

- Admin JSON bodies now stop reading above 40,000 bytes, including chunked and multibyte inputs; oversize returns 413. Non-object JSON returns 400.
- Exact route shapes and allowed methods reject extra suffixes before storage operations. Regression tests assert rejected requests do not change listings or history.
- Validation: all 132 Node tests, build/routes/assets/format/ICM checks and the compiled Cloudflare runtime passed. No production data, editor permissions, CRM configuration or email sending changed.

## Validation baseline

- Third public-experience audit: refined resource filters/cards, community guide navigation/reading layout and buyer/seller process cards. Guides & Tools is in shared navigation; empty Testimonials is omitted until approved reviews exist. Fixed resource category history visibility, worksheet reset focus and post-load fragment navigation. Community JSON-LD describes each Place and credits its primary photo. Validation: 139 Node tests, 104 browser checks, format/build/routes/assets/ICM passed. Desktop/mobile screenshots and 1151px/1280px header fit reviewed; physical-device and screen-reader checks remain unperformed.

- Preparation follow-up: buyer blank/filled downloads now use branded PDFs with checked prompts and appended notes; the shared bundle stays lazy. Mobile worksheet tabs follow the current step and complete-plan review starts at the beginning while retaining the guided return step. Consent honors GPC on reopening, validates stored choices, and download events retain safe public filenames. Actual buyer PDF pages and buyer/seller extracted notes reviewed. Validation: 138 Node tests, 98 browser checks, formatting/build/routes/assets/ICM passed. PDF checkmarks and notes reviewed in actual rendered exports. Physical printing remains unverified. PR #29 / merge `b393649` deployed successfully; production buyer page, updated bundle and PDF response verified.

- October 30 batch audit: warmer consistent card surfaces, clearer hero/inner-page hierarchy, community cards, inquiry/FAQ and footer polish. Nested-guide navigation and keyboard skip focus corrected; community social previews use their licensed local photos. Legacy malformed snapshots are isolated and recovery links lead to automatic listings. Inquiry analytics now retain form type; closing cookie choices returns keyboard focus. Validation: 138 Node tests, 91 browser checks and compiled runtime passed; six homepage/navigation checks passed again after the final hero adjustment. Physical-device and screen-reader review remain separate. PR #28 / merge `462f5b5` deployed successfully; production homepage styling, community metadata and missing-listing recovery verified.

- PR #21: 130 Node tests and 84 browser tests including automated WCAG checks and 320px widths; compiled runtime passed.
- PR #22: 131 Node tests, four targeted preparation/browser tests, build/route/asset/ICM checks and compiled runtime passed. Both PDF checklist pages visually reviewed; filled notes extracted; live download verified. These counts are release evidence, not permanent expected counts.
- No live test lead, email or CRM mutation was sent in these release checks.

## Operations still relevant

- D1 indexes from `002_indexes.sql` were verified present October 18; do not reapply as an outstanding migration.
- October 18 backup/restore drill passed: 9 photos and database content verified. Local backup is git-ignored; second off-device copy, retention and scheduling remain undecided. Scratch restore resources await a separately authorized cleanup; do not delete by inference.
- This checkout is `C:/Users/keith/Projects/hazen-site-next`. Other checkout/worktree changes may belong to Keith or another agent; inspect status before editing or merging.

- Blog publication preparation: article templates now include a linked reading guide, reading-time estimate, public source links, related guides and print-friendly source URLs. The three articles remain drafts; editorial notes stay private.
