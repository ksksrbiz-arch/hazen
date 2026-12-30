# Google Business Profile (GBP)

What is entered on Brad's Google Business Profile, what is still open, and the rules that keep it consistent with the site. Created 2026-12-21. For what is true on the site itself, read `context/STATE.md`.

## Ownership and status

- Owner for now: Keith's Google account. Brad has no Gmail. Ownership transfers to Brad later; he can create a Google account with his Hotmail address.
- Created 2026-12-21 as a service-area business. Verified (confirmed in Business Profile Manager 2026-12-29).
- Public profile: https://www.google.com/maps?cid=9992115003806857439
- Review link to send to clients: https://g.page/r/Cd84wsynH6uKEBM/review (no reviews yet as of 2026-12-29).
- Verification steps are Keith's and Brad's to perform. Claude does not record videos or enter verification codes.

## Entered on the profile

| Field | Value |
|---|---|
| Name | Brad Hazen |
| Category | Real estate agent |
| Type | Service-area business, no public address |
| Service areas (8) | Battle Ground, Vancouver, Camas, Washougal, Ridgefield, Brush Prairie, Salmon Creek, Clark County (WA) |
| Phone | (360) 921-9484, the business-card direct line |
| Website | https://bradhazen.com/?utm_source=google&utm_medium=organic&utm_campaign=gbp (submitted 2026-12-29, Google review pending then) |
| Appointment link | https://bradhazen.com/contact/ |
| Mailing address | Held by Keith for Google verification only. It is deliberately not stored in this repo and must never appear on the site or in structured data. |

Service-area sources: the first six match the six community pages in `src/content.json`; Salmon Creek is listed on Brad's Realtor.com profile; Clark County is the site's stated service area. Any can be removed on Brad's say-so. Hockinson is covered by Brad's Brush Prairie guide and is not listed separately.

Description (public text, 397 of 750 characters): "Brad Hazen is a Realty Pro broker serving Clark County, Washington, including Battle Ground, Vancouver, Camas, Washougal, Ridgefield and Brush Prairie. He helps buyers and sellers with homes, acreage, land and commercial property. Before real estate, Brad spent more than 22 years as a Clark County review engineer and more than 22 years in land surveying, which shapes how he looks at a property."

## Services (2026-12-29)

Six listed: Building lot sales, Buying agent services, Commercial property buying & sales, Land leasing & sales, Luxury property buying & sales, Seller's agent services. Keith approved removing First-time home buyer services, Real estate sales management, Relocation assistance and Warehouse property sales, checked during setup by accident. Luxury stays because the site lists it as a specialty.

## Photos (2026-12-29)
Seven on the profile: portrait, three boat and catch photos, and three of the Battle Ground home (front, back porch, shop). Some may still be pending Google review.
The home photos come from a public Realtor.com listing of the property (stamped 2018). On 2026-12-29 Keith relayed Brad's OK to use them on the site and the profile. They replaced a photo of a screen. Keep the stamp, and never publish the street address with them.
Still wanted from Brad: yard signs, open houses, closings or keys, walking land. No AI-generated or stock images of Brad, no storefront photo, and no other MLS listing photos without permission.

## Open

- Hours: the profile showed Sunday to Friday 9 AM to 5 PM, Saturday closed on 2026-12-29. Brad has not confirmed them.
- Address: Keith emailed Ramey Gardner on 2026-12-29 asking whether to keep the service area or show the Realty Pro office address. Awaiting a reply. Keep no public address until decided.
- Google Ads offers: declined. No ads, trials or paid products.

## Rules that keep the profile and the site consistent

1. Name, phone and website must match the site and Brad's documents. Phone is only (360) 921-9484. Do not use Homes.com's (360) 732-8205.
2. No public address. Realtor.com lists 12000 SE Mill Plain Blvd, Suite 101, Vancouver and Homes.com lists 7710 NE Greenwood Dr #140, Vancouver. Neither is confirmed as Brad's current office, so neither goes on the profile or the site (`context/references/brad-profile-sources.md`).
3. The license number is unconfirmed. Keep it out of the description, posts and photos shown on camera.
4. No reviews, ratings, sales counts or "top agent" claims. Ask real clients for reviews through the profile's own review link after verification; never write, buy or incentivize them.
5. The structured data in `scripts/seo.mjs` lists the same service areas as `areaServed`. If the profile's areas change, change both.
6. Open question for Keith and Brad: the profile name is "Brad Hazen" while the site's business node is "Brad Hazen Real Estate". Google wants the name to match real-world branding and documents. Decide which Brad actually uses, then align them.

## Remaining

1. Confirm hours with Brad.
2. Decide the address question after Ramey replies.
3. Recheck the pending photos and website link.
4. Transfer ownership to Brad's Google account (add him as Owner, then Keith steps down or stays as Manager as Brad prefers).

## Not verified

- That Brad's inbox received the website test emails (separate item, `context/references/inquiry.md`).
