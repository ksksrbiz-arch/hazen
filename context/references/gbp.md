# Google Business Profile (GBP)

What is entered on Brad's Google Business Profile, what is still open, and the rules that keep it consistent with the site. Created 2026-12-21. For what is true on the site itself, read `context/STATE.md`.

## Ownership and status

- Owner for now: Keith's Google account. Brad has no Gmail. Ownership transfers to Brad later; he can create a Google account with his Hotmail address.
- Created 2026-12-21 as a service-area business. Google offered video verification only (no postcard). Keith reports Google says verification can take up to 5 days; Business Profile Manager showed status "Processing" on 2026-12-21. Until verified the profile is not publicly visible and Google locks edits to services and most other fields.
- Verification is Keith's and Brad's to perform (the video, any live call). Claude does not record it and does not enter verification codes.

## Entered on the profile

| Field | Value |
|---|---|
| Name | Brad Hazen |
| Category | Real estate agent |
| Type | Service-area business, no public address |
| Service areas (8) | Battle Ground, Vancouver, Camas, Washougal, Ridgefield, Brush Prairie, Salmon Creek, Clark County (WA) |
| Phone | (360) 921-9484, the business-card direct line |
| Website | https://bradhazen.com/ |
| Mailing address | Held by Keith for Google verification only. It is deliberately not stored in this repo and must never appear on the site or in structured data. |

Service-area sources: the first six match the six community pages in `src/content.json`; Salmon Creek is listed on Brad's Realtor.com profile; Clark County is the site's stated service area. Any can be removed on Brad's say-so. Hockinson is covered by Brad's Brush Prairie guide and is not listed separately.

Description (public text, 397 of 750 characters): "Brad Hazen is a Realty Pro broker serving Clark County, Washington, including Battle Ground, Vancouver, Camas, Washougal, Ridgefield and Brush Prairie. He helps buyers and sellers with homes, acreage, land and commercial property. Before real estate, Brad spent more than 22 years as a Clark County review engineer and more than 22 years in land surveying, which shapes how he looks at a property."

## Known uncertainty: services list

The intended services were Building lot sales, Buying agent services, Commercial property buying & sales, Land leasing & sales and Seller's agent services. The page shifted during setup and a read-back showed five extra items checked: First-time home buyer services, New construction sales & leasing, Real estate sales management, Relocation assistance and Warehouse property sales. Whether they saved could not be rechecked because editing is locked before verification. After verification, open Edit services and remove anything Brad does not offer.

## Skipped on purpose

- Business hours: Brad's real hours are not known. Do not guess. Hours are also needed if Google falls back to a live video call.
- Photos: none uploaded yet. Use only Brad's own photos already approved for the site (`src/assets/`, see `context/references/image-assets.md`). No AI-generated or stock images of Brad, no storefront photo (there is no storefront).
- Google Ads offer: declined. No ads, trials or paid products.
- Appointment link: https://bradhazen.com/contact/ (add after verification).

## Rules that keep the profile and the site consistent

1. Name, phone and website must match the site and Brad's documents. Phone is only (360) 921-9484. Do not use Homes.com's (360) 732-8205.
2. No public address. Realtor.com lists 12000 SE Mill Plain Blvd, Suite 101, Vancouver and Homes.com lists 7710 NE Greenwood Dr #140, Vancouver. Neither is confirmed as Brad's current office, so neither goes on the profile or the site (`context/references/brad-profile-sources.md`).
3. The license number is unconfirmed. Keep it out of the description, posts and photos shown on camera.
4. No reviews, ratings, sales counts or "top agent" claims. Ask real clients for reviews through the profile's own review link after verification; never write, buy or incentivize them.
5. The structured data in `scripts/seo.mjs` lists the same service areas as `areaServed`. If the profile's areas change, change both.
6. Open question for Keith and Brad: the profile name is "Brad Hazen" while the site's business node is "Brad Hazen Real Estate". Google wants the name to match real-world branding and documents. Decide which Brad actually uses, then align them.

## If the video is rejected

Google then offers a live video call with an agent, available only during business hours, so Brad's real hours are needed first. For a service-area business show, in one continuous take: the street sign and surroundings, the home office or workspace, branded materials (business cards, Realty Pro signs and riders, lockbox, printed listing packets), and proof Brad manages the profile (a laptop on the profile manager and bradhazen.com, no passwords on screen). Handwritten or temporary signs get rejected. Keep client files and license numbers out of frame. Google's own pages: https://support.google.com/business/answer/14271705 and https://support.google.com/business/answer/7107242. Third-party guides add detail but are general practice, not Google rules.

## After verification (checklist)

1. Review and correct Edit services (see above).
2. Add Brad's real hours.
3. Add appointment link https://bradhazen.com/contact/.
4. Upload approved photos: portrait, plus Brad's own boat and home photos already on the site.
5. Copy the profile's public URL and add it to the `sameAs` list of the `RealEstateAgent` node in `scripts/seo.mjs`, with a test, and push through Keith's machine.
6. Optionally tag the website link with UTM parameters (`utm_source=google`, `utm_medium=organic`, `utm_campaign=gbp`) so GA4 shows profile visits; see `context/references/analytics.md`.
7. Transfer ownership to Brad's Google account (add him as Owner, then Keith steps down or stays as Manager as Brad prefers).
8. Update `context/STATE.md` and add a dated line to `context/CHANGELOG.md`.

## Not verified

- Whether the five extra services saved.
- Whether Google accepts the video, and when.
- That Brad's inbox received the website test emails (separate item, `context/references/inquiry.md`).
