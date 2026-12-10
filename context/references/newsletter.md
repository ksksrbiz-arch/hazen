# Brad’s field notes

The home, community, fishing and homeowner guide invitations use one email field. The button states the email purpose, with the consent text and privacy link beside it. Inquiries stay separate. Consent version `field-notes-v1` corresponds to “By signing up, you agree to receive Brad’s newsletter. Unsubscribe anytime.”

The live site uses `hazen-newsletter-production`. Branch previews use `hazen-newsletter-preview`. Both use the `NEWSLETTER_DB` binding and the schema in `database/newsletter/001_audience.sql`.

Use a dedicated D1 database bound as `NEWSLETTER_DB` in each Pages environment. Apply `database/newsletter/001_audience.sql` there. Keep preview signups separate from production. Missing storage returns an error. No campaign is sent by a signup. Duplicates preserve the original consent and opt-outs. A short-lived salted per-network counter and a hidden field limit automated signups.

Authorized editors can download the current active audience from Listing Studio. The CSV includes each recipient’s individual unsubscribe URL. Include that URL in each recipient’s newsletter, or use a mailing provider that enforces its own unsubscribe list as well. Honor email opt-out requests before the next send. To record a manual opt-out, use a bound email value in `UPDATE newsletter_members SET unsubscribed_at=CURRENT_TIMESTAMP WHERE email=? AND unsubscribed_at IS NULL`. Do not upload the subscriber CSV to a public repository. Audience collection is single opt-in. Campaign sending and its sender setup are separate.
