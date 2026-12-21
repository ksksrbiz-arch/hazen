# Inquiry delivery (contact, buy, sell, assessment, property forms)

Added 2026-12-21 at Keith's direction. Route: `POST /api/inquiry` → store in D1 → email Brad through Cloudflare Email Service.

## How it works

1. `src/site.js` validates, then POSTs the form (`application/x-www-form-urlencoded`, plus `formType`) to `/api/inquiry`.
2. `functions/api/inquiry/index.js` calls `server/inquiry.js`: POST only, `Origin` must equal the request origin, body capped at 12 KB, hidden `company_url` honeypot (fake success, nothing stored), server-side validation that mirrors the browser rules, 5 requests per network per 10 minutes (shared limiter in `server/newsletter.js`, separate `inquiry` counters).
3. The inquiry is stored in `inquiries` (`database/newsletter/002_inquiries.sql`, binding `NEWSLETTER_DB`) before email is attempted, so a lead is counted even if email fails. `delivery` is `pending`, `sent` or `failed`.
4. Email goes through the Cloudflare Email Service REST API (`POST /accounts/{id}/email/sending/send`) with `reply_to` set to the visitor, so Brad replies straight to them.
5. Only a confirmed send returns 200. Anything else returns 503/429/400 and the page falls back to the original email-draft flow. The page never says "sent" without server confirmation.
6. A confirmed send fires `inquiry_submitted` (form type only, no form values) if the visitor allowed analytics.

## Configuration (Cloudflare Pages, production environment)

| Name | Kind | Value |
|---|---|---|
| `NEWSLETTER_DB` | D1 binding | existing `hazen-newsletter-production`; apply `002_inquiries.sql` first |
| `CF_ACCOUNT_ID` | text | Cloudflare account id that owns the Email Service domain |
| `INQUIRY_FROM` | text | sender address on an onboarded Email Sending domain (for example `website@<sending-domain>`) |
| `INQUIRY_EMAIL_TOKEN` | secret | API token with only the Email Sending: Edit permission |
| `INQUIRY_TO` | text, optional | recipient; defaults to `src/contact.js` email (`b.hazen@hotmail.com`) |
| `TURNSTILE_SECRET` | secret, optional | Turnstile widget secret key (see Spam check below) |
| `TURNSTILE_SITE_KEY` | text, optional | Turnstile widget site key (public) |

Missing any of these returns 503 and the draft flow stays in use, so deploying the code first is safe.

## Cloudflare Email Service constraints (checked in Cloudflare docs 2026-12-21)

- Sending is beta. On the Workers Free plan it can send only to verified destination addresses; other recipients need Workers Paid.
- The recipient (`b.hazen@hotmail.com`) must be a verified destination address in Email Service. Brad has to click the verification link Cloudflare emails him; until then sends fail and rows are marked `failed`.
- `from` must belong to an onboarded sending domain. Onboarding adds MX/SPF on `cf-bounce.<domain>`, DKIM on `cf-bounce._domainkey.<domain>` and DMARC on `_dmarc.<domain>` (only if none exists). Onboarding bradhazen.com edits the live client zone's DNS: get Keith's go-ahead first.
- Pages Functions do not offer the `send_email` Workers binding, which is why this uses the REST API with a server-side token. Never put the token in `src/`, `dist/` or the repo.

## Current state

Live since 2026-12-21 (PR #49 merged, `main` at `7a32728`, Cloudflare Pages production deploy completed).

- bradhazen.com is onboarded for Email Sending in the Cloudflare account that owns the zone (Keith approved the DNS changes). Records: MX and SPF on `cf-bounce.bradhazen.com`, DKIM on `cf-bounce._domainkey.bradhazen.com`, DMARC `v=DMARC1; p=reject;` on `_dmarc.bradhazen.com`. Sender: `website@bradhazen.com`.
- Brad verified `b.hazen@hotmail.com` as a destination (Cloudflare showed Verified).
- `002_inquiries.sql` is applied to `hazen-newsletter-production` (the production `NEWSLETTER_DB`).
- Pages production variables `CF_ACCOUNT_ID` and `INQUIRY_FROM` are set. Keith created the API token `hazen-inquiry-email` (Email Sending: Edit only, scoped to that account, no expiry) and saved it as the `INQUIRY_EMAIL_TOKEN` secret himself; its value is not held anywhere in this repo or its tooling.
- One labelled test inquiry went through the live form: the page said "Your message was sent to Brad", and its production row has `delivery = 'sent'` with no `delivery_detail`. Whether it reached Brad's inbox (or junk) has not been confirmed by a person.
- GTM container `GTM-WG4QVGN8` Version 3 (`docs/analytics/gtm-container.json`) publishes the `inquiry_submitted` GA4 event; the live `gtm.js` contains it and the browser's `collect` request returned 204. Marking it a GA4 key event is still open: GA lists an event in Admin only after it has been processed (the list lags, possibly up to a day), and only listed events can be starred.

Rotate the token by creating a new one, replacing the Pages secret and then deleting the old token.

A 200 from the API is only treated as sent when the recipient is in `delivered` or `queued`; bounces, suppressions and unconfirmed bodies mark the row `failed` and return 503.

## Spam check (Cloudflare Turnstile)

Built and **live in production since 2026-12-21** (PR #51, `main` at `fb24478`; both variables are set in Pages). The code is inert whenever either `TURNSTILE_SECRET` or `TURNSTILE_SITE_KEY` is missing (a single one does nothing: no widget, no check). Honeypot, same-origin check and rate limit stay in force either way.

- Middleware (`functions/_middleware.js`) adds `data-turnstile-sitekey` to the inquiry form in public HTML pages and widens the CSP for those pages only: `https://challenges.cloudflare.com` in `script-src`, and `frame-src 'self'` plus that origin (the listing and search widgets are same-origin iframes) (`withTurnstileCsp`). `/studio` and `/api` are untouched; there is no `unsafe-inline`. Setting the variables needs a redeploy, not a build step.
- `src/site.js` loads Turnstile's `api.js` on first focus in the form and renders an `interaction-only` widget (`action: inquiry`), so visitors usually see nothing. The token is sent as `cf-turnstile-response` and the widget is reset after every attempt (tokens are single-use).
- `server/turnstile.js` verifies with Cloudflare `siteverify` (secret, token, `CF-Connecting-IP`; 8 s timeout) after validation and before the rate limit. The result must be `success`, `action = inquiry` and `hostname` equal to the request host. A missing, rejected, mis-scoped or unverifiable token (including Cloudflare unreachable) returns 403 `challenge`, stores nothing and sends nothing. Failing closed is deliberate: the visitor then gets the email-draft fallback, so no lead is lost.
- On the page, a 403, a blocked script or a failed challenge shows the draft with "Nothing has been sent".

To re-create or rotate it: Keith creates a Turnstile widget (Cloudflare dashboard → Turnstile) for `bradhazen.com` in the account that owns the zone, adds `TURNSTILE_SITE_KEY` (text) and `TURNSTILE_SECRET` (secret) to Pages production, and redeploys. Then send one real test inquiry and confirm the row is `sent`. To turn it off, delete either variable and redeploy.

## Applying the migration

`002_inquiries.sql` belongs to the newsletter database, not `hazen-listings`, so the `d1-migration` workflow (which covers `database/cloudflare/`) does not apply. With Keith's approval: `wrangler d1 execute hazen-newsletter-production --remote --file database/newsletter/002_inquiries.sql`. The file is `CREATE ... IF NOT EXISTS`, so it is safe to repeat. Branch previews use `hazen-newsletter-preview`.

## Reconciling saved inquiries

Every valid inquiry is stored before email is attempted. Rows end as `sent`, `failed` (email refused, with `delivery_detail`) or stay `pending` (the process stopped before or after sending, or the status write failed). A visitor whose send failed is shown an email draft, but one who leaves keeps only the saved row. Review rows that are not `sent`:

`SELECT id, created_at, form_type, name, email, phone, interest, delivery, delivery_detail FROM inquiries WHERE delivery <> 'sent' ORDER BY created_at DESC`

Check weekly until Brad has an inbox rule he trusts. A `pending` row may already have been delivered: look in Brad's inbox (check junk) for the visitor's address before contacting them, and do not resend blindly. Follow up on `failed` rows by email or phone, then record nothing else in D1. If the unreviewed count grows, add a digest email (not built).

## Visitor-facing outcomes

The page says "Nothing has been sent" only for known non-sends (refused, busy). A timeout or dropped connection is reported as unconfirmed ("may already have reached Brad") because the server may have delivered. The request stops waiting after 15 seconds and the form unlocks. If the provider confirms delivery but the status write fails, the visitor still gets the confirmation and the row stays `pending`.

## Privacy and ownership

The privacy notice (`src/content.json`, privacy page) states what is collected and kept. Inquiries hold name, email, optional phone, interest, location, timing and message. Delete a record on request with a D1 query by `id` or email. Do not log bodies. No CRM (Follow Up Boss) record is created; do not promise one.

## Verify

`node --test tests/inquiry-endpoint.test.mjs` (validation, header-injection, honeypot, limits, failure paths), `tests/browser/smoke.spec.mjs` (confirmed send and fallback), then `npm run verify` and `npm run check:runtime`. After go-live, send one real test inquiry and confirm it reaches Brad's inbox (check junk) and that its row shows `delivery = 'sent'`.
