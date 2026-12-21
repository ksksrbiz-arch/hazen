# Cloudflare Pages deployment

Repository: ksksrbiz-arch/hazen. Production: https://bradhazen.com/ (Keith authorized October 29, 2026). Preview: https://hazen-ci5.pages.dev/.

## Deployment settings

- Project: `hazen`; production branch: `main`; framework: None.
- Build command: `npm run verify`; output: `dist`; root: repository root; `NODE_VERSION=24`.
- Git integration builds on Cloudflare; no GitHub Actions. Browser/runtime checks run separately before release.
- Production marketing HTML is indexable only on the exact HTTPS apex origin. Static HTML and preview hosts retain noindex; noindex is not access control.
- Wait for deployment completion and check live content, not merely the deployment list's initial status.

## Inquiry delivery — live since 2026-12-21
Forms POST to `/api/inquiry` (store in D1, email Brad through Cloudflare Email Service). When sending is unavailable the page falls back to a draft: it validates the visitor's input, prepares an email draft and never claims an inquiry was sent. Configuration, the reconciliation query and the spam check are in `context/references/inquiry.md`. Keep provider keys server-side; never put credentials in the static build or the repo.

## Listing backend configuration

Actual project: `hazen`; hostname: `hazen-ci5.pages.dev`. Production bindings:

- D1 `DB`: `044f8f13-ea36-4fa6-b67e-330c58dbf050` (`hazen-listings`).
- R2 `PHOTOS`: `hazen-listing-photos` (private).
- `ACCESS_TEAM_DOMAIN`: `https://unify1.cloudflareaccess.com`.
- `ACCESS_AUD`: `039cc8a13d61072fe10ebbd898a124796ec1ec17eaa91b8efb4cfd8c63fbb264` (public application identifier, not a credential).
- `EDITOR_EMAILS`: enrolled editor emails, comma-separated; initial editor is the Cloudflare account email.

Access application ID: `42cdfe69-6542-4f3c-9831-64c121968575`. Its destinations protect `/studio` and `/api/admin`; policy grants the existing three enrolled editors (see architecture.md). Updating destinations for a custom domain also requires redeploying any changed runtime configuration. Preview has no production backend bindings. Both environments set `fail_open=false`.

The deployment bundles `/functions`, `/server`, and `jose`. `dist/_routes.json` includes all paths for hostname-aware HTML/robots/sitemap and dynamic routes; fingerprinted CSS/site JS, `/assets/*` and favicon bypass Functions. The schema was applied through the Cloudflare D1 API. Keep migrations additive and reviewed; `npm run build` does not migrate databases.


## Custom domain — October 29, 2026

Zone fd52f5881b3ce7ff29bcf82b9bbb3c07 is active in account 371afa6149061390a094cfbf8a184aff. Pages project hazen has bradhazen.com attached and active, with a proxied CNAME to hazen-ci5.pages.dev. www is redirect-only with a proxied A record to 192.0.2.1, following Cloudflare's redirect-host guidance; it does not need a Pages custom-domain association. Zone redirect ruleset 4997ca589f534d20ab5f79193d0f3185 selects HTTPS apex with 301, preserving path/query. Access destinations now include studio and api/admin on both new hosts as well as the original preview. Identity provider, editor membership and audience are unchanged.

Static build HTML stays noindex as a safe default. Functions now cover HTML/robots/sitemap on all hosts; immutable assets bypass them. Only successful public marketing HTML on https://bradhazen.com receives index/follow at runtime. Preview robots disallow all and its sitemap returns 404. Legacy properties, empty testimonials, agent login, widget, studio and API stay excluded. Generated sitemap contains only eligible published marketing pages; unapproved blog posts never enter it. Both `/listing-widget/` and `/search-widget/` are excluded.

Filtered results now appear on `/search/`; Ylopo uses bradhazen.realtypronw.net for full map search, accounts and listing details. New domain activation does not prove Follow Up Boss assignment. No mailboxes or email sending service have been provisioned for bradhazen.com. Forms still use visitors' email applications.


Current release verification is recorded in `context/STATE.md`; historical launch observations are in `context/CHANGELOG.md`.
