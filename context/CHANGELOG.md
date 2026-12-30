# Changelog — dated implementation passes

History, not instructions. Oldest first; append new entries at the end with a date and what was verified. Moved unchanged from docs/PROJECT_PLAN.md (line 59 onward) on 2026-10-18. For what is true now, read `context/STATE.md`.

## Reference recreation revision
Approved direction: close visual recreation of the reference. Implemented waterfront hero, gold (#bf902e) introduction band and buttons, Montserrat typography, three photo-backed buyer/seller cards, community photo tiles, Brad profile section and contact banner. Six community examples are included for design review, not a confirmed service-area list. Brad portrait remains pending; no fake headshot or testimonials. Accounts and live MLS search remain excluded. Total preview routes: 16. Browser preview of localhost is unavailable in this session; build and internal path checks pass.

## Optimization pass
Supporting image group reduced from 854,998 to 330,686 bytes (61% reduction). Added a 768px mobile hero variant, eager hero loading with reserved dimensions, and lazy decoding for lower-page images. Build fingerprints assets/CSS for immutable caching while HTML revalidates. Added active navigation, keyboard/outside-click menu closure, larger contact targets, draft buyer/seller/assessment content, and a 404 recovery page. `npm run check` verifies routes/assets, primary headings, preview noindex, working contact references, and image payload limits. CMS and online inquiry delivery still require implementation. Real-device/browser layout and performance have not been verified.

## Inquiry and community pass
Added contact, buyer, seller, and assessment inquiry forms with browser validation, email draft preparation, and copyable fallback. Added six drafted community guides based on official city/county resources. Refined Brad’s draft bio without publishing unconfirmed experience durations. Portrait, approved reviews, authorized listings, direct inquiry delivery, and CMS remain pending. All 17 generated HTML files pass the route, asset, heading, contact, and image checks.

## Navigation and usability pass
Added Properties to the shared navigation, mobile quick contact with safe-area spacing, inner-page breadcrumbs, inquiry jump links, community cross-links, buyer/seller/assessment FAQs, and fuller About/empty-state layouts. Removed the duplicate contact-page banner. Added initials favicon and social preview metadata, and fingerprinted JavaScript to prevent stale form code. Draft-form submit buttons stay disabled until JavaScript loads; no-JavaScript visitors get direct contact links instead of a form GET that could expose their entered details in the URL. Required fields reject whitespace-only entries. Portrait, reviews, MLS, CMS, and server email delivery still require real assets or separate configuration.

## Phase 2 planning update — October 10, 2026
Keith authorized planning visitor accounts, saved homes/searches, and email alerts while continuing the marketing site. Brad has an MLS login; existing IDX coverage and website permissions are unconfirmed. See [the Phase 2 scope](references/idx-and-mls.md). Preliminary integration budget is now $500–$1,000 if an existing approved provider supplies the functionality, rather than the earlier broad estimate. Confirm actual service and work before a fixed quote. Phase 1 remains active; no accounts or automated alerts are enabled.

## Listings and testimonials foundation
Added centralized property/testimonial models, publish controls, property card and detail templates, authorized photo galleries, listing attribution/update dates, contextual inquiry forms, and client-story layouts. The actual collections remain empty until Brad supplies approved content. These are manually maintained marketing listings, separate from future IDX inventory. Mobile contact bar hides while inquiry fields have focus to give the form more space. Content is edited in JSON and deployed through git; a client CMS is still pending.

## Listings-first scaffold — October 10, 2026
Brad’s primary goal is winning and promoting his own listings. Homepage seller calls to action and featured listings take priority over buyer account features. The public draft studio supports local preparation, photos, preview, and export. See [listing workspace architecture](references/listing-studio.md) for current boundaries and proposed authenticated publishing. Supabase schema/policies are scaffolded only; no database or credentials have been provisioned. Visitor accounts/MLS alerts remain planned, not enabled.

## October 10, 2026 — Cloudflare listing backend

Connected dedicated Hazen D1/R2 resources and Access email sign-in. Cloud editor replaces the local draft prototype: save, private preview, photo uploads, publish/unpublish/archive, public snapshot isolation, conflict detection and change history. Dynamic publication updates the website without a git deployment. First live editor session, private draft saving, photo upload and reload verified with skdev@1commercesolutions.com. Brad and the additional OneCommerce email were enrolled at Keith’s explicit request. Visitor accounts/saved homes/searches/alerts and MLS approval remain in IDX_PHASE_2.md. Automated inquiry delivery is still pending verified sender configuration.

## Listing management pass — October 10, 2026

Added searchable listing management, status/archived filters and counts, saved/unsaved and unpublished-change indicators, publication readiness, live-page links, recent change history, photo ordering and safe restoration of archived listings as private drafts. Public listing browsing adds address/title, status and price filters; property share metadata now reflects each listing. Privacy copy covers the authenticated workspace and retained archives. Automated inquiry delivery, MLS approval, approved content and final domain/indexing remain launch work.

## Property presentation pass — October 10, 2026

Added a shared property-page layout for public listings and authenticated saved-draft previews. The visitor experience now includes an enlarged photo viewer with keyboard/touch navigation, native sharing with clipboard/manual fallbacks, contextual showing-email drafts and printable property sheets. Brad can review all saved photos and listing fields on the finished page before publishing; unsaved edits remain excluded and private previews cannot be shared publicly. MLS numbers entered manually are displayed when provided. This does not import or synchronize MLS data. Test coverage includes preview authentication, private media paths, exclusion of internal notes/social metadata, unsafe draft tour URLs and public gallery markup.

## UI and UX pass — October 10, 2026

Refined the authenticated studio with a clearer library/editor hierarchy, status cards, persistent primary actions, a separate secondary-actions menu, clickable publication requirements, safe address-to-URL suggestions, contextual field hints, photo cover badges/counts and visible request feedback outside the editable form. Mobile controls wrap and the library stays accessible above the editor. Public listing pages gained section navigation, status-aware inquiries and a direct contact panel. Automated checks cover slug normalization and status-dependent inquiry behavior alongside existing auth/storage/runtime checks.

## Public page UI and UX pass — October 10, 2026

Simplified contact-page hierarchy by placing direct contact inside the inquiry panel. Shared buyer, seller, assessment and property inquiry forms now group contact details and plans, keep optional phone/timing in a disclosure, adapt address requirements to the chosen topic, and prepare a reviewable draft before visitors explicitly open their email application. Editing invalidates the previous draft; no inquiry is uploaded or automatically sent. Forms remain inert until JavaScript initializes. Added numbered buyer/seller/assessment process cards, section jump navigation, clearer community guide links/resources, calmer FAQ panels and mobile menu Home/direct-call links with keyboard focus closure. Approved content, headshot, MLS approval and verified email delivery remain launch work.

## Original imagery replacement — October 10, 2026

Keith instructed that Realty Pro’s exact imagery must not be used. Replaced the copied raster assets with six original AI-generated Pacific Northwest scenes and optimized WebP variants for the hero, background sections, community cards/headers and three circular feature images. The copied branding raster is also removed; brokerage affiliation remains text. Public imagery captions identify the scenes as illustrative, not actual listings or photos of specific communities. See IMAGE_ASSETS.md for the complete prompts, paths and byte sizes. Actual listing photos and Brad’s headshot must come from approved client assets.

## Listing photo preparation — October 10, 2026

Replaced the manual under-400-KB upload prerequisite with browser-side preparation of larger JPG/PNG/WebP sources. The studio now resizes/re-encodes website copies, shows batch progress and per-file failures, supports stopping, reports dimensions/sizes, and links preparation results to each photo description. No original is changed or uploaded, and preparation does not save or publish. The existing authenticated storage, ownership checks, photo limits and private/published snapshot isolation are unchanged. HEIC conversion, approved client photos, verified inquiry delivery, MLS permissions and final launch content remain pending.

## Listing promotion kit — October 10, 2026

More actions → Prepare Promotion Kit creates social-post, buyer-email and property-handoff templates from the current public listing fields. Copy Text has a manual selection fallback; Download All Templates produces a review-marked text file. No message, post or inquiry is sent. Missing title/address/price/description are identified rather than invented. Pending and Sold use status-specific wording; Sold prices are labelled listed prices. Private permission notes and media filenames are excluded. A property page link is included only when the saved published version matches the current draft and page address; private/unpublished edits never get a public link. Edits and loading another listing clear prepared copy to avoid stale facts. Templates use the entered description as written; they are not AI-generated sales claims. Brad must verify accuracy and permissions before sharing.

## Seller marketing experience — October 10, 2026

Added a public listing-marketing page explaining the property presentation, pricing/positioning discussion, proposed outreach channels, and feedback decisions. Homepage now introduces dedicated listing pages and directs sellers to the approach or a property conversation. The Sell page links the approach and includes a six-part preparation guide with a downloadable text checklist and no registration gate. Copy distinguishes built website capabilities from photography, advertising, brokerage/MLS distribution and other services Brad must confirm. No results, sale-price promises, testimonials, or actual listing inventory were invented. Seller inquiries still prepare an email draft and require the visitor to send it.

## Guided seller inquiry — October 10, 2026

Sell and listing-marketing pages now offer Pricing guidance, Preparing to list, and Marketing my property conversation choices. Selecting one focuses the inquiry and prefills an optional conversation focus. Shared inquiries include an optional property-detail disclosure for selling/assessment topics: focus, property type, and features/updates. These prompts add no required fields. Switching to a buyer or other topic hides/disables them and excludes prior seller details from the email draft. Topic/goal/field changes invalidate an earlier draft. The browser bundle uses a shared, tested draft formatter with an explicit field allowlist; no form data is uploaded or stored and email opening/sending remains an explicit visitor action.

## Printable seller worksheet — October 10, 2026

While Ylopo/provider discovery is pending, added a standalone seller checklist with 18 review prompts, optional questions, an on-screen progress count, reset controls and a dedicated print layout. Entries remain in the current page; no account, persistent site storage, backend submission or external service is involved. The existing blank text download is retained. Sell and listing-marketing pages now link to the worksheet. Printed notes use a text-only mirror so long questions are not clipped by textarea print rendering. MLS search, visitor account/alert infrastructure and CRM overlap remain pending Brad’s response.

## Listing photography preparation — October 10, 2026

Added a standalone photography guide with room/site shot planning, preparation, accurate-image guidance, and an organized handoff to Brad. Linked it from the listing approach and authenticated photo editor; the editor link opens separately to preserve the working draft. Includes a print layout and direct seller conversation/checklist links. No photos, client claims, paid services, or external integrations are added by this guide. Ylopo-dependent work remains pending.

## Public collection refinements — October 10, 2026

Expanded Brad’s own manually maintained property collection with optional whole-dollar price bounds and minimum bedrooms, applied-filter summaries, persistent clear controls, and clearer empty/no-match recovery. Bedroom filters exclude absent counts so land is retained only when no bedroom restriction is selected. Invalid or reversed price bounds are not applied and produce explicit feedback. Filters remain standard GET navigation and work without JavaScript; no accounts, saved searches, provider data, or MLS integration.

## Visitor flow simplification — October 10, 2026

Hide collection filters when no listings are published; show distinct buying and selling next steps instead. Filters remain available once Brad publishes properties. Email inquiry review now temporarily hides the editable fields and submit controls, bringing the draft and send/copy/edit choices forward. Edit restores the fields; changes invalidate the prior draft. The site still prepares drafts only and sends nothing automatically.

## Cloudflare delivery and response hardening — October 10, 2026

Confirmed production D1/R2 bindings, no preview data bindings, and disabled public R2 development domain. Enabled Pages build caching through the project API. Static pages and all Functions responses now share restrictive script/style/source, frame, and browser-permission headers; private preview referrer policy remains intact. Published media uses browser-only revalidation and R2 ETags, with publication checked before every conditional request; unchanged GET responses return 304 and HEAD uses metadata only. Unpublished/archived photos remain unavailable even with a previously valid ETag. Missing storage or transient failures return a non-cacheable 503. No edge media cache, external analytics, or new services were enabled.

## Marketing sheet and short caption — October 10, 2026

Expanded the authenticated promotion kit with a concise property caption and same-page printable marketing sheet. The sheet uses whitelisted entered public facts and the current prepared cover photo; internal notes and private photo routes are excluded. Unpublished/changed drafts carry an explicit working-draft label and no public URL. Editing or cloud operations invalidate the kit and sheet; preview never saves, publishes, or sends. Browser print can produce a PDF; actual print/PDF output is not verified in automated checks.

## Campaign planning and follow-up — October 11, 2026 (UTC)

Expanded the promotion kit with a campaign launch brief, status-aware agent outreach copy and a seller-update outline. Presentation and planning formats are grouped in the selector and included in the text download. Launch approvals, channel owners, dates and budgets remain explicit prompts; seller activity, showing counts, feedback and spend must come from actual records. No metrics or completed marketing services are invented. These formats retain public-fact allowlists, draft warnings, matching-publication link guards and edit invalidation. No CRM, MLS, automated posting or message delivery is added.

## Itemized billing draft — October 11, 2026 (UTC)

Started an editable scope ledger covering 24 completed deliverable bundles through the marketing-sheet release. Iterative revisions are grouped by deliverable, not charged as separate tasks or guessed hours. Fees are unassigned and the build subtotal remains blank until every bundle is priced. The earlier $3,500 working estimate was superseded by the agreed $1,500 fixed build price. Pending MLS/Ylopo, visitor accounts/alerts, direct inquiry delivery, approved assets and final launch work are excluded. Campaign planning and follow-up are a subsequent addition to the promotion-tools bundle.

## Public resource discovery and community handoff — October 10, 2026 (Pacific)

Added a public guides/tools hub grouping existing seller preparation, photography, listing approach, assessment, buying, community and property resources. Linked it from the mobile menu/footer and added contextual resource links to Buy, Sell, About and assessment pages. Cards and link rows adapt to small screens without adding imagery or external services. Community guide inquiries now carry only a known public community slug into the general contact form, preselect buying and show an editable starting-point notice. Unknown/duplicate values and other query data cannot prefill inquiry details. No inquiry is stored or sent automatically; Cloudflare delivery remains separate work. The route checker now resolves query-bearing internal links by pathname and verifies their anchors.

## Buyer preparation and worksheet retention — October 10, 2026 (Pacific)

Added an 18-prompt buyer conversation worksheet, optional questions/notes, review progress, reset, print layout and blank text download. Linked it from the buying page and public resource hub. Buyer and seller worksheets now share rendering and behavior, and Download My Worksheet preserves the current reviewed prompts and notes in a local text file. Notes and checkbox values stay in the current page until the visitor explicitly downloads or prints; no storage, inquiry submission or automated message is added. Export formatting has bounded inputs and excludes unrelated fields. Actual printer/PDF output remains unverified.

## Public guide discovery — October 11, 2026

Added an in-page resource finder with buying/selling categories, title-and-description keyword matching, live result counts, clear filters and an empty state. Multiple search words must all match the resource. Category jump links also reset the search so their destination stays visible. Controls appear only after initialization; all eight guides remain usable without JavaScript. Filtering does not submit or retain visitor searches. No MLS, accounts or external service integration was added.

## Community comparison — October 10, 2026

Added a temporary, three-community shortlist to Communities. Selected cards reuse existing guide introductions and official-resource links, with common visit prompts and a buyer worksheet link. Selection controls and shortcut appear only after JavaScript initialization; the original guide grid remains the fallback. The inquiry handoff accepts only one allowlisted set of one to three unique community slugs, rejects ambiguous/unknown/repeated/oversized sets, and fills editable buyer location context. Selections travel in the contact-page URL only when the visitor continues. No account preferences are saved and no inquiry is sent automatically. No new property inventory or location rankings are implied.

## Client handoff preparation - October 11, 2026

Added a private Listing Studio Guide with the six-step save/review/publish workflow, common tasks, troubleshooting, promotion limits and Brad's post-handoff responsibilities. The editor opens it separately to preserve unsaved work; a text copy is downloadable. Studio authorization and private/no-store responses cover both routes. Anonymous access is included in runtime checks. A launch checklist records remaining content, provider and acceptance requirements. The $1,500 build price is agreed; $225 monthly technical maintenance is proposed. Listing entry and ongoing marketing operations belong to Brad, not maintenance.

## Agent sign-in and workspace branding - October 11, 2026

Added a branded `/agent-login/` entry with existing original PNW illustration, BH mark, secure sign-in button, email-code instructions and visitor contact alternative. It collects no credentials and links to the existing protected studio. The public footer links to Agent Sign In. Studio now has the same mark, favicon and shortcuts for property entry, promotion preparation and the private guide. Full Cloudflare Access login colors/logo are organization-wide and would affect ClearView; keep those shared settings unchanged. Hazen-specific app name/logo can be set independently without changing policies. Backup/recovery, first approved listing validation and IDX onboarding remain launch work; branding does not imply those are complete.

## Editor interruption recovery - October 11, 2026

Added truthful session, conflict, server and connection errors, a 25-second request timeout with no automatic mutation retry, a separate-tab sign-in path and a read-only connection check that retains current editor fields/photos. Download Working Notes works for incomplete drafts and includes current text/authorization notes/photo descriptions, but excludes photo bytes and unrelated credentials/media paths. It is a private text recovery aid, not a complete backup or import format. Tests cover error distinctions, lost mutation replies, timeout and incomplete/zero-valued recovery notes. Full backups and a recovery drill remain pending.

## Public recovery and homepage resilience - October 11, 2026

Missing static pages and unavailable property links now use branded recovery pages with useful buying/selling/resources navigation and direct contact. Unknown property pages retain HTTP 404; failed property collection reads retain 503. No request path or private listing state is echoed. Recovery responses are non-cacheable, noindex and secured by middleware. When the listing database query fails, the homepage retains its marketing content and displays a truthful featured-listing fallback instead of returning a whole-page error. Isolated runtime checks simulate unpublication and a database outage; no live storage is modified.

## Preparation tools across visitor journeys - October 11, 2026

The homepage now introduces the seller worksheet, buyer worksheet and photo preparation guide, with a direct path to the full resource hub. Buy and home assessment expose useful preparation links beside their primary inquiry action. Related resources now connect community guides, comparison, worksheets, photography and listing marketing in both directions. All links remain native and usable without JavaScript; the comparison section itself still requires JavaScript. No new registration, tracking or inventory was introduced.

## Inquiry UI and validation - October 11, 2026

Shared public inquiries now show a current details/review stage, field-specific validation messages and an error summary with links that focus the affected controls. Required whitespace-only values are rejected; native email validity is retained. ARIA invalid/described-by states connect each error while preserving existing hints. Topic changes update assessment-address requirements and remove irrelevant errors. Valid details still prepare only an email draft; edit retains values and returns to the details stage. Native validation is disabled only after the enhanced handler initializes. Mobile draft actions stack with full-width targets and the step list uses vertical rows. No data is submitted, stored or sent automatically.

## Reading and question navigation UI - October 11, 2026

FAQs now use individual disclosure cards with clear plus/minus cues and a JavaScript-enhanced Show/Hide All Answers action. Native question disclosures work without JavaScript. On-page links use larger button-style targets and indicate the selected URL fragment; targets can receive native anchor focus. Long biography/privacy/community sections are left-aligned with a bounded reading width and calmer spacing. Other-community links use consistent full-height grid targets, stacking on narrow screens. Content and inquiry delivery behavior are unchanged.

## Worksheet UX and progress - October 11, 2026

Buyer and seller worksheets now prioritize downloading the completed worksheet, show a native progress bar and per-section reviewed counts, and provide native topic/notes jump links. Selected prompts have clearer highlighting and whole-section review state. Notes show the available character allowance. Overall progress text changes only when the check count changes, reducing repeated screen-reader announcements while typing. Reset clears the download-reminder state, so it does not falsely ask for another download before one has occurred. No entries are persisted or sent. Added controls are excluded from print styles; actual printed output remains a launch check.

## Public profile enrichment and typography - October 11, 2026

Expanded Brad’s introduction and homepage summary using the supplied Homes.com and Realtor.com profiles, with native external directory links on Meet Brad. Added specialties and profile service areas to agent metadata. Recorded conflicting experience totals, office addresses and phone details in BRAD_PROFILE_SOURCES.md; existing business-card direct contact remains authoritative. No directory listings, headshots, transaction statistics or reviews were imported.

Corrected the static Montserrat Medium face declaration from an inaccurate 400–700 range to weight 500. Native system fonts now supply body/control weights while the existing Medium face is reserved for headings. Disabled synthetic font weights and introduced one shared typography layer with larger reading text, labels, helpers and navigation across marketing, inquiry, preparation tools, branded login and the private workspace. Print-specific dimensions remain unchanged. Desktop live layout/interaction review is required after deployment; private authenticated and physical-device/print verification remain launch checks.

## First two real listings - October 11, 2026

User requested publication of E Yacolt Road (RMLS 24202394, $2,000,000, 1.5 acres) and NE Hazen Avenue (RMLS 24434415, $12,000,000, 11.35 acres), supplying Homes.com and Realtor.com property URLs. Core facts and Active status were cross-checked with the supplied Realtor.com pages. Yacolt uses the source’s displayed 0/E Yacolt address, not the 305 number in the legacy URL, and retains the agent-owner disclosure. Land-lease wording and parcel division claims are presented as questions to verify, not guaranteed terms or approvals.

Both records use the normal D1 draft/published snapshot and private R2 photo model, so Brad can edit, republish, unpublish and archive through Studio. Seven source image copies are preserved without retouching or watermark removal, below the existing 400 KB photo budget. Sources, record IDs, image URLs and SHA-256 hashes are recorded in `docs/imports/brad-listings-2026-10-11.json`. Map and boundary captions identify approximate outlines. Existing archived QA is untouched. Public status remains manually maintained; no MLS syncing is implied.

Added optional property type, lot acres and HTTPS source URL through draft normalization, validation, Studio fields, public cards/details, promotion copy and recovery notes. Missing home counts remain absent for land. Tests cover survival through save/render/export and rejection of negative acreage or unsafe source URLs. Publication and live gallery verification complete this increment; broader launch acceptance remains pending.

## Brad’s supplied headshot - October 11, 2026

Replaced homepage and Meet Brad portrait placeholders with the user-supplied square headshot. Responsive 400px and 800px WebP copies retain the full image without retouching or cropping; the uploaded source remains unchanged. Native srcset/sizes, lazy loading, explicit dimensions and asynchronous decoding keep the portrait efficient and prevent layout shifts. Onboarding and launch records now mark the headshot received; brokerage logo files remain outstanding.

## Backup drill and Windows fix — October 18, 2026

First real backup, verify and scratch restore against the live Cloudflare account, run from Keith's PC. All passed (details in `context/STATE.md`). The drill exposed that `scripts/backup.mjs` could not spawn `npx` on Windows; fixed by running wrangler's bin through `process.execPath`. The repository was restructured into the ICM layout the same day.

## Premium polish and listing overhaul — October 22, 2026
Audited the live build before changing it: images were already WebP, assets already immutable-cached, below-fold images natively lazy, fonts preloaded as a 12 KB subset. Framer Motion was not added: the site is static HTML with no React, so CSS transitions and a small IntersectionObserver slide-in reveal (transform only; opacity fades made axe flag mid-transition contrast) (`src/site.js`) are used, all gated on `prefers-reduced-motion`. New `src/polish.css`: 44px targets for standalone links (footer, breadcrumbs, page actions, chips; a Playwright audit at 390 and 820px went from 11-16 undersized targets per page to the unavoidable inline ones), button/card/menu transitions, busy and confirmed states on Share Listing. New `src/listings.css` and a rewrite of card and detail markup in `server/public.js`: fact chips, photo count, calculated per-acre rate, excerpt, status colours; detail page with a gallery grid, At a glance, Highlights, Disclosure callout, Property details table, map link and a sticky contact card. New optional `highlights` and `keyDetails` listing fields (model, server whitelist, Studio form, recovery export). Tests: 110 pass, including new `tests/listing-detail.test.mjs`. Not done: real-device, screen-reader and print review; the two Yacolt and Hazen listings in D1 have no highlights or details yet, so Brad or Keith must add confirmed facts in Studio.


## Price reduction field — October 22, 2026
Added optional `originalPrice` (model validation, server whitelist, Studio field, recovery export). Cards and detail pages show "Price reduced · Was $X" (and the drop on detail) for Active or Pending listings, never for Sold. Keith confirmed the two imported listings were reduced by $8,000,000 on the same date (Yacolt $10M to $2M, Hazen $20M to $12M); the date is not recorded and is not shown. Listing data in D1 is not yet updated; that write still needs approval.

## Search and blog preparation — October 29, 2026
Built Search Properties page/navigation and moved Brad's featured section ahead of seller marketing. Added source/approval/date-gated blog rendering and private interview kit, with no empty public blog. Fixed Windows route-check file URL. Researched and verified explicit MLS gallery selection for Brad's two parcels; disproved agentId=HAZENB as a sufficient filter even with featured. Strict CSP unchanged; widgets remain isolated. No runtime account changes or deployment. See search-and-blog-implementation.md for evidence and remaining work.

## 2026-10-29 — MLS-selected preview gallery

- Featured MLS 24202394 and 24434415 through the Ylopo widget on home and /brads-listings/. New listings require adding their MLS numbers.
- Isolated vendor permissions to /listing-widget/; private editor security and legacy property pages remain intact. Direct property links remain available if the widget cannot load.

## 2026-10-29 — Listing experience quality pass

- Refined homepage hierarchy, mobile actions and search presentation. Restyled provider cards while retaining RMLS logos and brokerage attribution.
- Added accessible detail links, automatic bounded frame sizing, loading status and direct-link outage fallback. Parent checks the sending frame before accepting layout messages.
- Compared the public Realty Pro profile with the custom site; the profile currently shows a broad brokerage gallery. Lead-routing verification and Brad-approved blog content remain pending.

- Updated the privacy explanation to describe provider listing requests, external search/accounts, and the separate local email-draft forms. Verification: 119 unit checks, 28 pages, compiled runtime; browser checks include provider outage and spoofed resize protection.

## 2026-10-29 — Community SEO and blog preparation

- Replaced repetitive community copy with six distinct, primary-source guides, linked citations, review date, guide navigation, FAQs and search/buyer links.
- Added intent-specific page titles and community descriptions, matching sharing titles and per-page Open Graph URLs. No indexing or production-domain change.
- Wrote two unpublished article drafts with source notes and Brad interview prompts. Added checks that unapproved drafts stay out of the public build.
## Bug sweep (2026-10-29)
Reviewed PR #9 and the repo with the blog path exercised by a temporary published post (reverted). Fixed four defects: (1) `scripts/blog.mjs` threw a bare RangeError for out-of-range dates such as 2026-13-01; it now raises the intended publication error; (2) homepage note cards used h2 under the section's h2, now h3; (3) article breadcrumbs skipped the Real estate notes parent; (4) `functions/_middleware.js` still rewrote `#featured-listings`, which no longer exists after the homepage became the static Ylopo gallery (`#brad-mls-listings`), so every homepage request ran a D1 query that changed nothing. The homepage now serves the static shell with `Cache-Control: no-store` and does not read D1; the unused `homepageListingFallback` was removed. Verified: `npm run verify` 122 pass, 0 fail, 0 skipped; `npm run check:runtime` passes; Playwright 70 pass (axe included); build with a temporary published post passes `npm run check`. Not changed: D1 listings are reachable only via /properties/ and the journey card since Properties left the navigation (VERIFY with Keith that this is intended).

## Bug sweep, second pass (2026-10-29)
Reviewed PR #10 and the server/functions code. Fixed: with JavaScript off the gallery showed "Loading selected listings…" forever and the no-script note pointed at links hidden inside a closed details element; the note now starts hidden (revealed by `src/site.js`) and the no-script text names the fallback links. Ran `npm audit fix` (no force): the three dev-only findings (undici via miniflare and wrangler, used by `check:runtime`) are cleared; `jose` and the shipped runtime were unaffected. Verified: `npm run verify` 123 pass, 0 skipped; `check:runtime` passes; Playwright 73 pass, including a new no-JavaScript test. Reviewed and left alone: empty catches in `server/public.js` (deliberate URL validation), media content type (uploads always set it).


## 2026-10-29 — Consistent listing navigation

- Homepage journey card 03 and public property-detail breadcrumbs now lead to /brads-listings/. Legacy detail URLs and private Studio previews remain available.

## Bug sweep, third pass (2026-10-29)
Fixed the header menu: clicking a menu link with the mouse did nothing. The `focusout` handler in `src/site.js` closed the menu in a microtask while focus was still moving from the Menu button to the link, so the link was hidden before the click landed and the click hit the page underneath. It now closes only when focus moves to a known element outside the menu (Escape and outside-click handling are unchanged). Added Playwright tests for mouse navigation from the menu and for closing on outside click and on keyboard focus leaving; the navigation test fails on the old handler.

Reviewed PRs #13 and #14 and ran a throwaway ESLint pass (undefined names, unused code, duplicate keys, unreachable code) over `functions/`, `server/`, `scripts/`, `src/`, `tests/` and `tools/`. Removed dead code left by the homepage change: the unused `cards` import in `functions/_middleware.js`, the unused `featured` list in `scripts/build.mjs`, and an unused import in `tests/browser/smoke.spec.mjs`. Remaining lint findings are false positives (`site.js` shares scope with files the build concatenates before it; `DOMException` is a browser global; `permissionNote` is destructured on purpose to keep it out of public output). Probed and found sound: listing validation (`src/listing-model.js`), draft cleaning and publish checks (`server/listings.js`), inquiry draft building (field limits match `maxlength`), community and SEO additions, and the unapproved blog drafts (none can publish). Verified: `npm run verify`, `check:runtime` and Playwright pass.


## October 29, 2026 — bradhazen.com activation

Keith authorized connecting his purchased domain and putting the existing site live. Added hostname-aware production indexing, canonical/share URLs, public sitemap, preview/private exclusions and canonical redirect fallback. Cloudflare apex/www custom domains and DNS point to hazen-ci5.pages.dev; a zone rule redirects HTTP/www to HTTPS apex while preserving path/query. Extended the existing Access application's destinations without changing editor membership, JWT audience or provider. Updated the private guide's links and provider status. No D1/R2 changes, new tracking, email delivery or blog publication. Local verify (128 tests and 28 generated pages) and compiled runtime checks passed, including production-versus-preview robots/metadata, sitemap exclusions, redirect and anonymous protection. Browser and hosted verification recorded in the release handoff.


## October 29, 2026 — domain live verification

PR #15 deployed as 034fe32, Cloudflare deployment 8f4a6a3d-fd90-4bcc-a1c9-ce637509e0a7. Verified HTTPS apex, 301 HTTP/www paths and queries, canonical/share image, indexable marketing pages, excluded previews/private/legacy pages, public-only sitemap and Access redirects. Desktop/mobile browser checks loaded both Ylopo listings without page errors; search still opens Brad's provider account. All 73 local browser tests passed. Simplified www to a dedicated proxied redirect A record (192.0.2.1) and removed the unnecessary pending Pages association; HTTPS redirect rechecked successfully. Provider/FUB assignment and signed-in new-origin editing remain separate unverified items.


## October 29, 2026 — automatic Ylopo agent gallery

Replaced fixed MLS selection with the vendor's numeric agentId filter and explicit empty propertyTypes. Positive/negative remote controls distinguish valid filtering from silently ignored parameters. Actual widget browser test returned three Brad-attributed active records, including a commercial record absent from the previous selection. Both Yacolt MLS representations retained. Uses existing vendor display only, without a scrape/sync/import job. Keeps sandbox/security, provider links, fallback links and six-card display cap. External-domain approval, secondary co-listings and FUB routing are not claimed verified.

Validation: npm run verify passed (128 tests, 28 generated pages), compiled runtime checks passed, and all 75 Playwright browser tests passed. Live vendor widget test rendered three Brad-attributed records with no mlsId in its request.


## October 29, 2026 — on-site property search

Implemented user-authorized inline market search with an isolated provider frame, city/price/type/bedroom filters, progressive 6-to-24 results, validation, reset, empty states, load timeout and retry. Stale results hide during requests/failures; callbacks are matched to the current query. Preserved provider-rendered attribution and Brad-subdomain detail/map/account links, opening new tabs. Parent frame messages require the exact window and bounded height. No CRM, account, DNS or lead-send changes. Widget excluded from indexing/sitemap; marketing/editor CSP unchanged. Local live-provider browser tests verified filtering, 12-card expansion, zero results and reset at mobile width; returned Camas listings respected price and bedroom constraints. Browser regression tests cover validation, failure recovery controls and message isolation. Full hosted maps and lead assignment remain outside this release.

Validation: npm run verify passed (130 tests, 29 generated pages), compiled runtime checks passed and all 80 browser tests passed. Direct live-widget axe audit found no WCAG A/AA violations after contrast corrections. Desktop image sizing verified against card width; mobile live filters/more/empty/reset had no page errors or horizontal overflow.

## October 30 — preparation tools and local photography

Buyer and seller preparation now offer guided steps, section navigation, progress, review-all and print-all behavior; page-only checks/notes remain unsent and unsaved. Photo preparation now lets visitors select planned views. Resource entrances and planning cards received the dark-green, warm-neutral editorial treatment. Old resource links to manual properties now point to Brad's live gallery.

All six community cards and guide images use actual local photographs. Source, author, capture date, license, adaptation notes and download provenance are recorded in src/community-photos.json and credited publicly. CC BY-SA photo adaptations retain their source license. Some source photography is older (Camas 2005); dates are displayed. Brush Prairie uses its actual post office; no unrelated scenic photo is substituted. Other illustrative site imagery remains labeled separately.

Validation: 130 Node tests, 84 browser tests including accessibility, mobile width and guided/print state; build/route/image checks. Production verification follows deployment.

## October 30 — printable seller PDF

Seller downloads now use a branded two-page Letter PDF instead of advertising the blank TXT file. The guided worksheet's Download My PDF generates the same design locally with reviewed checkboxes and an additional notes page when needed; no entries are submitted. The PDF library loads only on demand. Blank PDF is generated from the same seller prompts during build. Legacy TXT URL remains available for compatibility but is no longer linked from seller tools.

Verified PDF rendering on both checklist pages, extracted filled notes, browser download bytes/filename and page-state behavior, 131 Node tests, build checks and compiled runtime checks.


## October 30 — current repository documentation

Rewrote README/current state and reconciled contributor, deployment, architecture, plan, intake, imagery, Studio and search references with the live site through PR #22. Added AGENTS.md routing to the shared CLAUDE instructions and a preparation/PDF maintenance reference. Removed superseded pre-launch/no-MLS/manual-homepage gates; preserved current authorization boundaries, provider/lead-routing uncertainty and blog approval. Historical lab experiments remain labeled historical. Site-change and handoff workflows distinguish technical release from unresolved client acceptance. Documentation-only: no application behavior, provider account, access policy or customer data changed.


## October 30, 2026 — backend request hardening

Admin JSON now uses bounded streaming reads (40,000-byte maximum), rejects non-object input and reports oversized requests as 413. Exact route/method validation prevents trailing path segments from selecting an unintended operation. Regression coverage verifies cancellation, multibyte limits, unchanged listing/history state on rejection and a valid save at the limit. Updated current provider notes with the October 30 Ylopo reply; no integration, production data or account changes.

Validation: `npm run verify` passed (132 Node tests, build, route/asset, formatting and ICM checks); `npm run check:runtime` passed against isolated local storage, including authenticated draft preview and unpublication. No live test lead or production data mutation.


## October 30, 2026 — 1commerce footer credit

Added a small outlined “Built by 1commerce” badge in the shared public footer, linking to Keith's requested marketing site. Retains a 44px touch target, keyboard focus and a screen-reader new-tab notice; wraps on small screens and is hidden when printing.

Validation: 132 Node tests and 85 browser tests passed, including automated WCAG checks. Build, route/asset, formatting and ICM checks passed. Footer visually reviewed at 1440px and 320px with no horizontal overflow.
# October 30, 2026 — SEO and analytics foundation

- Added Person/WebSite/WebPage/Breadcrumb structured data using existing verified public facts; retained preview/private noindex behavior.
- Added consent-based production measurement for pages, engagement, inquiries, preparation tools and Ylopo search/detail activity. Listing scope and primary-agent ownership are independent; missing provider identity remains unknown. No form answers or query-string values go into analytics.
- Dedicated GTM version 2 published with explicit event allowlist, exact hostnames and personal-data detection disabled. GA4 reporting dimensions configured; sitemap accepted in Search Console. Provider-side tracking installation is still pending because Brad's account exposes no search-subdomain code control.
- Validation: 136 Node tests/build/route checks, compiled Cloudflare runtime, and 88 browser checks (one homepage navigation timeout passed on targeted retry). Live release verification is recorded in STATE after deployment.

## October 30, 2026 — measurement release verified

PR #26 and deployment `ae54ce76-8d79-4e14-a4d0-7fb9b1cb75a0` verified on bradhazen.com. Google HTTP 204 responses confirmed page/search/results and Brad/other-agent listing-click dimensions; GA4 Realtime showed the test session. Seven custom dimensions, 14-month event retention and Search Console linking are saved. Added a 320px consent-panel regression check (four analytics browser tests pass). Realty Pro subdomain installation remains a documented provider-side blocker; no support message or test lead was sent.

## October 30, 2026 — batch audit and visual refinement

- Refined hero spacing, typography, warm card surfaces, community tiles, inquiry panels, FAQs and footer contrast. Screen-only styling preserves printable preparation layouts and existing branding.
- Corrected nested-section navigation semantics and keyboard skip focus. Community social previews now use the matching licensed photograph and image description.
- Isolated malformed legacy published listing snapshots; recovery actions point to the automatic featured gallery. No inventory imports or provider configuration changed.
- Added form-type context to inquiry analytics and focus restoration after cookie choices. No visitor answers are measured and no drafts are reported as delivered leads.
- Validation: 138 Node tests, 91 browser checks (automated WCAG, 320px layouts, keyboard navigation, search/gallery and preparation flows), compiled runtime, build/routes/assets/format/ICM. Six homepage/navigation checks rerun successfully after the final hero adjustment. Desktop/mobile screenshots reviewed separately; no physical-device or screen-reader testing.

## October 30, 2026 — preparation completion and consent repair

- Upgraded buyer blank and filled downloads to branded Letter-size PDFs using the shared lazy PDF bundle. Reviewed topics and visitor notes stay local; legacy text downloads remain compatible.
- Guided worksheets keep the selected mobile tab visible, and complete-plan review starts at the first section.
- Optional analytics respects Global Privacy Control after reopening choices, validates remembered consent timestamps/types, and retains safe public PDF/TXT resource identifiers.
- Validation: 138 Node tests, 98 browser checks, formatting/build/routes/assets/ICM passed. Actual blank and filled buyer PDF pages were visually reviewed, and buyer/seller notes extracted. Physical printing remains unverified.

## October 30, 2026 — resources and community experience audit

- Refined resource filters/cards, community guide navigation/reading layout, buying/selling process cards and contextual preparation links with screen-only styling.
- Shared navigation exposes Guides & Tools and omits empty Testimonials until approved reviews are published; the existing fallback page remains available.
- Fixed resource category Back/Forward visibility, worksheet reset focus and post-load worksheet fragment navigation.
- Community structured data now identifies the actual community Place and credits its licensed primary photograph, retaining Brad as publisher.
- Validation: 139 Node tests, 104 browser checks, format/build/routes/assets/ICM passed. Desktop/mobile screenshots reviewed; no overflow and header fits at 1151px/1280px. Physical-device and screen-reader checks remain unperformed.

## October 30, 2026 — first three article drafts

Developed the two existing drafts and added seller preparation, with practical actions, official local sources checked October 30, proposed internal links and three voice/review prompts per article. Added individual Markdown articles and a printable local HTML review packet. All three remain draft/unapproved with no publication dates; no blog routes or bylines are published. Brad has not yet supplied voice samples or firsthand examples.

## October 30 — Article publication preparation and provider follow-up

Added article reading guides, reading time, safe public sources, related tools and print source URLs. Drafts remain unpublished and approval-gated. Sent the authorized Ylopo clarification with documentation/examples and activated a 30-minute reply monitor. Validation: 140 Node tests and build/route/format/ICM checks passed. Browser suite: 103 passed initially; one provider-page load timeout passed on its targeted rerun. Article preview at 390px and 1280px passed overflow and section-navigation checks; mobile screenshot reviewed. Draft routes remain absent from the public build.

## November 1 — Homepage profile and listing flow

Moved Brad’s introduction directly below the hero in a bordered portrait card with direct contact, inquiry and biography links. A listing jump link leads into the automatic featured gallery; wider search follows it. Removed the duplicate lower profile and replaced the introductory band. Existing biography and portrait reused. Validation: 139 Node tests, format/build/routes/ICM; desktop/mobile screenshots at 1440, 390 and 320 pixels. No provider, CRM or article publication changes.

## November 1 — Profile experience clarification

User-confirmed profile copy now explicitly states over 22 years as a Clark County review engineer and over 22 years of land surveying experience on the homepage and About cards.

## November 1 — Listing loading and browser recovery

Added parent-side timeout even if the listing frame fails, near-viewport loading status, responsive placeholder cards, retry without full-page reload, offline/reconnected messaging and explicit empty results. Loading frames no longer collapse the area to their initial tiny document height. Deduplicated/batched provider resize messages and added provider connection hints inside the isolated frame. Featured/search links now use native new-tab anchors rather than scripted popups, retaining analytics and noopener. Provider filters, fresh data and isolation remain unchanged. Validation: 139 Node checks, build/routes/format/ICM and compiled runtime; full 106-test browser pass, then targeted gallery/search/analytics checks after native-link changes. Mobile loading/recovery screenshots reviewed. No guaranteed upstream speed improvement is claimed.

## December 9, 2026 — Fishing With Brad first build

Added the lifestyle-led homepage, Fishing With Brad navigation and fishing overview, and a practical Southwest Washington boat and RV storage guide. Added metadata and sitemap coverage. Replaced the homepage hero illustration with a credited Columbia River sunrise photograph. Prepared on a review branch while Brad’s original fishing photos, reports and promotional approvals are pending.

## December 9, 2026 — Fishing With Brad homepage copy

Adapted Brad’s marketing plan into a first-person homepage introduction, retaining both independently confirmed experience statements and linking the outdoor focus to buyers’ property criteria.

## December 9, 2026 — Fishing guides on the homepage

Made fishing guides the lead hero action and placed photo-led guide cards directly below the hero. Added separate salmon, albacore, and halibut and lingcod guides with links to state agency resources. Added a banner linking to boat storage and community guides. Resized and credited public-domain fishing photographs. Prepared for draft preview review.

## December 9, 2026 — Expanded fishing and property guides

Reworked the three fishing articles and boat-storage guide around trip planning and property tours. Added regional photos, reviewed agency sources, quick-reference graphics, jump navigation, checklists and common questions. Added Article markup, complete nested breadcrumbs, distinct descriptions and contextual guide links. The expanded guides remain in the draft preview.

## December 9, 2026 — Fishing With Brad production release

Merged PR #36 and verified the homepage, fishing hub and four guides on bradhazen.com, including production indexing headers and sitemap entries. Checked guide layout, photos and navigation across four viewport widths. Updated the compiled runtime check to compare the homepage before and after the isolated listing database fails, and to support the browser executable override used by the browser suite.

## December 9, 2026 — SEO and AI search discovery pass

Audited all 26 URLs in the live XML sitemap. Prepared location- and intent-specific snippets, Brad’s ProfilePage and portrait metadata, credited Article images, a fishing collection ItemList, and truthful field-guide sitemap dates. Added relevant buyer and riverside community links and a local ramp comparison. Production-only large image previews are allowed on the review branch without changing preview crawl restrictions, private paths or optional analytics.

## December 9, 2026 — Realty homepage redesign preview

Rebuilt the homepage around the credited Columbia River photo, a lighter masthead, rounded cards and a shared visual treatment for real estate and fishing. Brought search, home valuation and Brad’s own featured listings into the primary browsing paths. Kept all three fishing guide links and the boat-storage guide together near the top. Consolidated duplicate buying and selling sections into one set of links, and retained community guides, preparation tools and the existing listing and contact integrations.

## December 9, 2026 — Review branch spacing and navigation

Published the redesign on the Cloudflare Pages review branch. Reduced reserved space before Realty Pro returns featured listings, tightened the homepage layout and replaced the tall contact banner with a direct inquiry and call panel. Fishing field guides and other marketing pages now share the light masthead and rounded title treatment. The provider still sets the gallery height once listing cards arrive.

## December 9, 2026 — Compact community, fishing and planning sections

Replaced the six tall community cards with linked, labeled photos in a two-column phone layout. At a 390px viewport the homepage community grid measured 403px tall, down from 2,180px. Reworked the three preparation tools into descriptive links and made the two coastal fishing stories compact illustrated rows beneath the featured Columbia River guide on phones. Checked all six town destinations were present and followed the Battle Ground card at four viewport widths.

## December 9, 2026 — Meet Brad on the review branch

Rewrote the About page in the first person and connected Brad’s separately confirmed review engineering and surveying experience to concrete land, selling and boat-storage questions. Used his existing portrait, credited Columbia River photo, direct contact details and public directory links. The homepage introduction leads into the new page. Prepared for Brad’s voice review.

## December 9, 2026 — Review branch browser QA

Corrected the listing-photo guide’s low-contrast introduction and added the route to the browser accessibility suite. Checked the featured gallery and the Yacolt detail on the deployed review site.

## December 9, 2026 — Motion, depth and live listing accessibility

Added pointer and keyboard feedback to property and fishing cards. The four long field guides show reading progress and the current section, and offer a night palette that follows the system until the visitor chooses one. Reduced motion and print receive separate treatments. The two Realty Pro widgets now share accessible card labels and legible location text.

## December 9, 2026 — Realty redesign production release

Keith authorized the complete review branch for bradhazen.com in PR #38. The reviewed build includes the listing photo and location contrast fixes, property link accessible names, the first-person About page and four guides with optional night reading. Preview QA passed on 31 public routes in three browser engines at six viewport sizes, including a paced retest of the temporarily rate-limited requests.

## December 9, 2026 — Brokerage references and interaction feedback

Linked Brad’s Realty Pro site, the regional listing service and Washington’s license lookup in three clearly labeled badges. Added a credential section on About and a sitewide footer link. Search now flags unapplied edits while leaving the current results identified. Both checklists support undo after clearing. The mobile menu shows its open state, and the inquiry copy button confirms successful clipboard access. No license number or endorsement is asserted.

## December 9, 2026 — Brokerage wordmark comparison preview

Matched the Realty Pro, Inc. mark on Brad’s business card to the brokerage’s original artwork. The preview moves that single mark into the public header, footer and About page. RMLS links sit with property results and Washington’s broker lookup stays in the credentials section. No license number, sales count or membership seal was added.

## December 9, 2026 — Brokerage wordmark release

Keith approved PR #40 for main after the mobile comparison. The release uses the reviewed header, footer, license lookup and listing attribution.

## December 9, 2026 — Homeowner guide, service pages and newsletter review

Added Brad’s homeowner guide with city, county and Washington sources. Reworked the three homepage destinations around a specific inquiry and replaced the old buyer search FAQ. Added optional, one-field newsletter signup at the end of editorial pages, an editor-only audience export and a subscriber opt-out.

## December 9, 2026 — Mobile first impressions on Buy, Sell and Home Value

Replaced each service-page opening with a full-width regional photograph, a short first-person introduction and one inquiry action. Phone-specific crops preserve the landscape or house above the text. Photo attribution sits immediately below the image, followed by the first practical question. The review remains on PR #41.

## December 9, 2026 — Homeowner guide, service pages and Field Notes release

Merged PR #41 and deployed the Buy, Sell and Home Value pages and the Battle Ground homeowner guide. Applied the newsletter schema to a dedicated production D1 database and connected it to the Pages project. Verified separate production and preview newsletter bindings and preserved listing storage and editor settings.

## December 9, 2026 — Brad’s photo release

Keith approved PR #42 for main. Added 12 of Brad’s photos to eight public pages, with captions tied to the fishing guides, boat-storage measurements and Battle Ground acreage advice. Verified all photos on the reviewed preview and checked the placements at four screen widths.

## December 9, 2026 — Remaining community photography

Brought forward three credited photographs from the earlier visual branch without replacing the current site layout. Vancouver, Camas and Battle Ground use the new images alongside their own local guides. The six existing community photos use responsive WebP sources.

## December 12, 2026 — Website meeting follow-up

Replaced the homepage seller illustration with Brad’s supplied Battle Ground home photo. Refined the About and service-page copy using confirmed background and added a Homes for Anglers section to Buy that links to the existing boat-storage guide.

## December 12, 2026 — Credentials and listing access

Made Brad’s confirmed Clark County review engineering and land surveying experience scannable on the homepage and About page. Put the brokerage link outside the listing embed on both public gallery pages. Live browser QA confirmed East Yacolt Road and NE Hazen Avenue rendered before the fallback change.

## Site health check — December 12, 2026

Live check of bradhazen.com after PR #44: both featured listings load, fallback links present, sitemap (28 URLs) and robots correct. Fixed: featured gallery photos were ~310px wide inside wider desktop cards (ported the search widget's image rules); zero beds/baths/sqft hidden on land and commercial cards; business structured data typed as RealEstateAgent with published facts only; Wrangler updated for a dev-only `ws` advisory. Added `tests/listing-card-display.test.mjs`. Browser and runtime suites could not run in this session (no Chromium download); changes were checked on the branch preview and production instead.

## December 12, 2026 — Photographs for Guides & Tools

Added topic-specific photography to all ten resource cards. Used Brad’s Battle Ground home and Duckworth, the Vancouver waterfront, and seven licensed Pexels photographs. The cards keep their existing links and filters. Credits and source licenses appear below the grid.

## No AI scenery and footer cleanup — 2026-12-12
Replaced the generated river scene behind inner page headers, the sign-in panel and the social-preview fallback with the credited CC0 Columbia River sunrise; replaced the generated porch behind the contact banner with the public-domain Columbia Gorge evening photo; replaced the seller-marketing showcase illustration with Brad's Battle Ground home. Removed the "Design preview" footer sentence, rewrote the footer imagery note and the last "Say you love the house" hypothetical in the homeowner guide. Built output contains no generated image on any public page. `npm run verify` passed (163 tests). Source: Ramey Gardner's suggestions 2 and 9, approved by Keith December 12.
Also rewrote the "Picture coming home in the dark" scenario in the same guide as a plain instruction (follow-up commit).

## Inquiry endpoint — 2026-12-21
Added `POST /api/inquiry` (`server/inquiry.js`, `functions/api/inquiry/`), the `inquiries` D1 table (`database/newsletter/002_inquiries.sql`), a per-feature limiter scope in `server/newsletter.js`, the client send-with-fallback flow in `src/site.js`, the `inquiry_submitted` analytics event, updated privacy/footer/guide copy and `context/references/inquiry.md`. Verified on the branch: 12 new endpoint tests, full unit suite, build, route/ICM checks and browser smoke/analytics specs. Not verified: a real send. That needs the D1 migration, a sending domain, an API token and Brad's destination verification. The 320px horizontal-scroll browser checks already failed on `main` in this sandbox and are unchanged.

Review fixes (same day): the form is now serialized before its fieldsets lock (disabled controls were being left out of the POST), the request stops waiting after 15 seconds, a timeout or dropped connection is shown as unconfirmed instead of "Nothing has been sent", and a failed status write after confirmed delivery no longer reports failure. Documented how to apply the migration to the newsletter database and how to review saved inquiries that did not send.

## Inquiry delivery goes live — 2026-12-21
Keith approved each production step. bradhazen.com was onboarded for Email Sending (six DNS records added to the live zone), Brad verified `b.hazen@hotmail.com`, `002_inquiries.sql` was applied to `hazen-newsletter-production`, `CF_ACCOUNT_ID` and `INQUIRY_FROM` were added to Pages, and Keith created the `INQUIRY_EMAIL_TOKEN` secret himself. PR #49 reached `main` at `7a32728` (pushed from Keith's machine because the GitHub integration cannot merge) and Cloudflare Pages deployed it. Verified: a labelled test inquiry through the live form showed "Your message was sent to Brad" and its production row has `delivery = 'sent'`. Not verified: arrival in Brad's inbox or junk folder. GTM container Version 3 (adds `inquiry_submitted`) was imported and published; the live `gtm.js` contains the event and `google-analytics.com/g/collect` returned 204. Open: mark `inquiry_submitted` as a GA4 key event once GA lists it. Also corrected the Studio guide and `cloudflare-pages.md`, which still said the forms only prepare an email draft.

## Inquiry Turnstile spam check — 2026-12-21
Added an optional Cloudflare Turnstile check to `/api/inquiry` (`server/turnstile.js`), the widget in `src/site.js`, and request-time site-key injection plus a CSP widened only on public pages (`functions/_middleware.js`, `server/response-security.js`). It does nothing until `TURNSTILE_SECRET` and `TURNSTILE_SITE_KEY` are both set, so merging is safe. Verified in this branch: 5 new server tests (not configured, verified, missing/rejected/wrong action/wrong host/HTTP error/unreachable/oversized token, order versus honeypot and validation, key injection and CSP) and 4 browser tests with a stubbed Turnstile (token sent once and widget reset, failed challenge, blocked script, server 403). Not verified: the real Cloudflare widget and siteverify, which need a widget and its keys. Details in `context/references/inquiry.md`.

## Turnstile review fixes — 2026-12-21
Two defects found in review of the Turnstile branch before merge, both fixed. (1) The widened CSP set `frame-src` to Cloudflare only, which dropped the `default-src 'self'` fallback and would have blocked the same-origin `/listing-widget/` and `/search-widget/` iframes as soon as both Turnstile variables were set; `frame-src` now includes `'self'`. (2) The challenge timeout started only after the Turnstile script loaded, so a stalled script request left the locked form on "Sending…"; script loading now gives up after 10 s and falls back to the email draft. Verified: unit test updated (19/19), two new browser tests (stalled script; listings iframe under the widened CSP, which fails without the fix and passes with it), and the 10 inquiry and Turnstile browser tests pass. Not verified: the real Turnstile widget.

## Turnstile live, Google Business Profile created - 2026-12-21
Turnstile is now enabled in production (PR #51), so `STATE.md`, `inquiry.md` and the README no longer call it inert or awaiting merge. Production `inquiries` holds two labelled test rows, both `sent`. Keith created Brad's Google Business Profile as a service-area business with eight service areas, the direct phone, bradhazen.com and a hidden mailing address; the verification video is submitted and the profile shows "Processing". The site's `RealEstateAgent` `areaServed` now lists the same eight areas (new assertion in `tests/listing-card-display.test.mjs`). Added `context/references/gbp.md` with what was entered, what is uncertain (the services list), what waits on verification and a post-verification checklist. Not verified: Google's decision on the video, whether the five extra services saved, and arrival of the test emails in Brad's inbox.

## Closing offer drafted - 2026-12-21
Brad asked for his exact wording on the site: "With every closed transaction, I offer my clients a free salmon fishing trip on my boat." Built from one source (`src/closing-offer.js`) as a homepage band, a band above the contact banner or at the end of the buy, sell and about pages, and a footer line on every public page. Verified: 188 of 188 tests, build (33 routes), `npm run check` (37 pages), `npm run check:icm`, offer present on 33 of 36 built pages (the three without it are the noindex studio and sign-in pages). Merged at Keith's direction on 2026-12-21. Not verified: brokerage and regulatory review, which is still open (`context/references/closing-offer.md`).

## Closing offer in the homepage hero and photo band - 2026-12-22
Brad asked for the free fishing trip on the front page itself and a nicer look, after sending a design preview. Added a hero block (gold "Free salmon fishing trip" label, his exact sentence, "Ask about the trip" link) between the existing intro and the buttons, keeping all existing hero text. Restyled the band on every page as a photo card using Brad's own `brad-boat-salmon.webp` with an "A thank you from Brad" label and an "Ask about the trip" button. Wording still comes only from `src/closing-offer.js`. Not used from the preview: its Columbia River or Pacific Ocean wording, "Let's go fishing." heading and lender/season disclaimer, since Brad's approved sentence does not include them. Verified: tests (191 of 191), build (33 routes), `npm run check` (37 pages), `npm run check:icm`, and a visual check of the homepage and `/buy/` at desktop and 390px width from a local build. Not verified: Realty Pro review (still open), and the live page after deploy.

## Analytics visit count check — December 22, 2026
GA4 was not broken: a consented visit from Keith's Chrome sent `page_view` (HTTP 204) and appeared in Realtime; GTM version 3 targets `G-QSEE7DZFHP`. GA showed no views Dec 14–20 because GA loads only after Allow analytics and the site had no consenting visitors that week (4 users in the prior 28 days). Found Cloudflare Web Analytics' auto-injected beacon blocked by CSP (`blocked (csp)` in the browser network log); allowed `https://static.cloudflareinsights.com` in the public-page CSP, added a privacy-page sentence and a policy test. `npm run verify` passed (189 tests). `check:runtime` could not run here (Playwright browser download blocked).

Follow-up the same day: after PR #55 the beacon loaded but its report to `https://cloudflareinsights.com/cdn-cgi/rum` was still `blocked (csp)`; added that host to the public-page `connect-src`.

Also December 22, on Keith's choice: Google Analytics is on by default instead of opt-in. First-time visitors see a notice (OK / No thanks); No thanks or Global Privacy Control keeps GA off; invalid or stale stored choices fall back to the default. Privacy page and browser tests updated. Browser tests could not run in the cloud sandbox (no Chromium); behaviour verified on the preview and live site instead.

## December 24, 2026 — experience cards

Added a lead card for Brad's 27 years as a real estate broker (supplied by Keith), replacing the "Real Estate Broker · Realty Pro, Inc." line on the homepage and About page, and restyled the three experience cards. On About the cards moved up into the intro. Verified with `npm run verify` and desktop and phone screenshots of the local build.

## December 24, 2026 — visual refresh

Upgraded typography and photography presentation site-wide (see STATE). Replaced the Montserrat browser test with one for the new self-hosted fonts. Verified with `npm run verify`, the browser suite (132 pass; `/search/` and `/search-widget/` fail only because the listing provider is unreachable from the build container) and screenshots at 1440, 1180 and 390px, plus overflow checks from 320 to 1920px. Keyboard, screen-reader and real-device review not done.

## December 23, 2026 — sharper versions of Brad's photos

Replaced 11 of Brad's low-resolution photos with 2x versions upscaled locally with Real-ESRGAN (70% blend with a plain resize) and updated their width and height attributes. Method and limits are in `context/references/image-assets.md`. Compared face and detail crops side by side before export.

## Google Business Profile follow-up: December 29, 2026
Profile confirmed verified. Added the appointment link, tagged the website link, uploaded five of Brad's published photos (the home photo was later removed at Keith's request for poor quality, leaving four) and removed four accidental services. Linked the profile from the site footer and `RealEstateAgent` `sameAs`, with a test. Emailed Ramey Gardner about service area versus office address. `npm run verify` passed (191 tests, 2 skipped; build, routes and ICM).

## Battle Ground home photos: December 29, 2026
Brad OK'd (relayed by Keith) using photos from an old public listing of his home. Replaced the blurry home photo on the site with the front view and added the back porch and shop to the About page. Added the same three to the Google profile.
