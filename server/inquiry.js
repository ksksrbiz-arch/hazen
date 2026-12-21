import {contact} from '../src/contact.js';
import {
  inquiryDraftBody,
  inquiryInterests,
  inquiryKinds,
  inquiryTimings,
  sellerGoals,
  sellerPropertyTypes
} from '../src/inquiry-model.js';
import {noStore, readFields, withinLimit} from './newsletter.js';
import {turnstileConfig, turnstileField, verifyTurnstile} from './turnstile.js';

// Room for the longest valid message (percent-encoded) plus a Turnstile token (up to 2 KB).
const maxBody = 12288;
const messages = {
  sent: 'Thanks. Your message was sent to Brad.',
  invalid: 'Check the highlighted details and try again.',
  busy: 'Too many requests. Please try again later.',
  unavailable: 'Sending is temporarily unavailable.',
  challenge: 'We could not verify this request. Please try again.'
};
const multiline = new Set(['message', 'propertyFeatures']);
// Control characters never reach a header, a subject or the stored record. Single-line fields lose line breaks too.
const clean = (value, max, keepLines = false) => {
  let text = String(value ?? '');
  // eslint-disable-next-line no-control-regex
  if (keepLines) text = text.replace(/\r\n?/g, '\n').replace(/[\u0000-\u0009\u000b-\u001f\u007f]/g, '');
  // eslint-disable-next-line no-control-regex
  else text = text.replace(/[\u0000-\u001f\u007f]+/g, ' ');
  return text.trim().slice(0, max + 1);
};
const reply = (key, status = 200, extra = {}) =>
  Response.json({message: messages[key], ...extra}, {status, headers: noStore});

// Returns {data} (a Map-like with .get) or {errors: [field names]}. Mirrors the browser rules in src/site.js.
export function validateInquiry(fields) {
  const errors = [];
  const values = {};
  const limits = {
    name: 100,
    email: 150,
    phone: 40,
    location: 200,
    message: 1500,
    propertyFeatures: 600,
    interest: 60,
    timing: 40,
    sellerGoal: 40,
    propertyType: 40
  };
  for (const [key, max] of Object.entries(limits)) {
    const raw = clean(fields.get(key), max, multiline.has(key));
    if (raw.length > max) errors.push(key);
    values[key] = raw.slice(0, max);
  }
  const kind = clean(fields.get('formType'), 20);
  if (!inquiryKinds.includes(kind)) errors.push('formType');
  if (!values.name) errors.push('name');
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email) || values.email.split('@').length !== 2) errors.push('email');
  if (!inquiryInterests.includes(values.interest)) errors.push('interest');
  if (values.timing && !inquiryTimings.includes(values.timing)) errors.push('timing');
  if (values.sellerGoal && !sellerGoals.includes(values.sellerGoal)) errors.push('sellerGoal');
  if (values.propertyType && !sellerPropertyTypes.includes(values.propertyType)) errors.push('propertyType');
  if (values.interest === 'A home assessment' && !values.location) errors.push('location');
  if (errors.length) return {errors: [...new Set(errors)]};
  return {kind, values, body: inquiryDraftBody({get: key => values[key] ?? ''})};
}

// Cloudflare Email Service REST API. Credentials come only from Pages environment secrets; nothing is built into the site.
export function emailConfig(env) {
  const {INQUIRY_EMAIL_TOKEN: token, CF_ACCOUNT_ID: account, INQUIRY_FROM: from} = env;
  if (!token || !account || !from) return null;
  return {token, account, from, to: env.INQUIRY_TO || contact.email};
}
export async function sendInquiryEmail(config, {values, body}, fetcher = fetch) {
  const response = await fetcher(`https://api.cloudflare.com/client/v4/accounts/${config.account}/email/sending/send`, {
    method: 'POST',
    headers: {Authorization: 'Bearer ' + config.token, 'Content-Type': 'application/json'},
    body: JSON.stringify({
      from: {address: config.from, name: 'bradhazen.com inquiries'},
      to: config.to,
      reply_to: {address: values.email, name: values.name.replaceAll('"', '')},
      subject: 'Website inquiry: ' + values.interest,
      text:
        body + '\n\n—\nSent from the inquiry form on bradhazen.com. Reply to this email to answer ' + values.name + '.'
    })
  });
  if (!response.ok) throw new Error('email_' + response.status);
  // HTTP 200 only means the request was accepted: confirm the recipient was delivered or queued, not bounced or suppressed.
  const outcome = await response.json().catch(() => null);
  if (outcome?.success === false) throw new Error('email_rejected');
  const result = outcome?.result;
  if (result?.permanent_bounces?.length || result?.suppressed_recipients?.length) throw new Error('email_bounced');
  if (!result?.delivered?.length && !result?.queued?.length) throw new Error('email_unconfirmed');
}

export async function inquiryRequest({request, env}, fetcher = fetch) {
  if (request.method !== 'POST') return new Response(null, {status: 405, headers: {...noStore, Allow: 'POST'}});
  if (request.headers.get('Origin') !== new URL(request.url).origin)
    return new Response(null, {status: 403, headers: noStore});
  const db = env.NEWSLETTER_DB,
    config = emailConfig(env);
  // Without both a database and a verified email path nothing is claimed as sent: the page falls back to an email draft.
  if (!db || !config) return reply('unavailable', 503);
  try {
    const fields = await readFields(request, maxBody);
    if (!fields) return reply('invalid', 400);
    // Hidden field: real visitors leave it empty. Pretend success so bots learn nothing.
    if (fields.get('company_url')) return reply('sent');
    const parsed = validateInquiry(fields);
    if (parsed.errors) return reply('invalid', 400, {fields: parsed.errors});
    // Spam check, when configured. A failed check stores nothing and the page offers the email-draft fallback.
    const challenge = turnstileConfig(env);
    if (
      challenge &&
      !(await verifyTurnstile(
        challenge,
        {
          token: fields.get(turnstileField),
          ip: request.headers.get('CF-Connecting-IP'),
          hostname: new URL(request.url).hostname
        },
        fetcher
      ))
    )
      return reply('challenge', 403);
    if (!(await withinLimit(db, request, 'inquiry', 5))) return reply('busy', 429);
    const id = crypto.randomUUID(),
      {values, kind, body} = parsed;
    await db
      .prepare(
        'INSERT INTO inquiries(id,form_type,interest,name,email,phone,location,timing,body) VALUES(?,?,?,?,?,?,?,?,?)'
      )
      .bind(id, kind, values.interest, values.name, values.email, values.phone, values.location, values.timing, body)
      .run();
    try {
      await sendInquiryEmail(config, parsed, fetcher);
    } catch (error) {
      await db
        .prepare("UPDATE inquiries SET delivery='failed', delivery_detail=? WHERE id=?")
        .bind(String(error?.message || 'email_error').slice(0, 80), id)
        .run();
      return reply('unavailable', 503);
    }
    // The provider already confirmed delivery: a failed status write must not send the visitor back to resend.
    // The row stays 'pending' and is the reconciliation signal (see context/references/inquiry.md).
    await db
      .prepare("UPDATE inquiries SET delivery='sent' WHERE id=?")
      .bind(id)
      .run()
      .catch(() => null);
    return reply('sent');
  } catch {
    return reply('unavailable', 503);
  }
}
