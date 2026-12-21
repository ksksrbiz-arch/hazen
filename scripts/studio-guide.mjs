const steps = [
  [
    'Start a private draft',
    'Choose New Listing Draft. Enter the title, public address, listing page address, price, status and description. Add optional property facts and a tour link if available. The MLS number is a reference field; it does not import an MLS listing.'
  ],
  [
    'Prepare your photos',
    'Add authorized JPG, PNG or WebP photos. Export HEIC as JPG first. The studio prepares smaller website copies; keep the originals yourself. Describe every photo, choose a cover and adjust the order. Up to 20 photos can be included.'
  ],
  [
    'Check details and permissions',
    'Add public listing attribution, a review date and an internal authorization note. Keep private client information out of both descriptions and notes. Expand publication requirements to find missing fields.'
  ],
  [
    'Save and review',
    'Choose Save Draft Online and wait for the saved confirmation. Open Saved Page Preview to review the saved property page privately. Quick Preview includes current unsaved edits. Neither preview publishes the listing.'
  ],
  [
    'Publish and check the live page',
    'Choose Publish Listing when the information and photos are approved. Confirm the action, then use View Published Listing to check the website. The feature checkbox controls whether an eligible listing appears on the homepage.'
  ],
  [
    'Keep the listing current',
    'Open the listing from the library, update facts or status, save and review, then publish again. Saved edits remain private until republished. A changed listing page address changes its public link after publication.'
  ]
];
const common = [
  [
    'The property is pending or sold',
    'Update Listing status, review the description and pricing, then save and publish again. Sold properties are excluded from homepage features but can remain in the property collection. Listed price is not a confirmed sale price.'
  ],
  [
    'I want to remove it from the website',
    'More actions → Unpublish Listing removes the public page and retains the draft. Archive Listing also retains its history and moves it to Archived. Restore as Draft keeps it private until you publish again.'
  ],
  [
    'My change is not on the website',
    'Saving and publishing are separate. Look for Unpublished changes, review the saved preview and publish again when approved. If a save or publish fails, wait for a success message before assuming the change is online.'
  ],
  [
    'A photo will not upload',
    'Check the supported format and preparation report. Use source files up to 25 MB each and 100 MB per selection. Export HEIC as JPG. Stop Preparing Photos keeps copies already prepared; remove or replace a failed photo before continuing.'
  ],
  [
    'The editor reports a conflict or sign-in issue',
    'Choose Download Working Notes to preserve your current text, even if the draft is incomplete. Photo files are not included; keep originals separately. Keep this tab open while signing in separately or using Check Connection. Sign in again if requested. For a conflict, reopen the listing to review the latest saved version before reapplying changes. Contact your developer if the issue persists.'
  ],
  [
    'I want a copy of my listing',
    'More actions → Export Listing JSON downloads the current complete listing details. Download each website photo separately and retain the original photo files. JSON alone is not a complete photo backup.'
  ]
];
export const studioGuideText =
  [
    'BRAD HAZEN - LISTING STUDIO GUIDE',
    'Brad manages listing entry, property accuracy, photos, pricing, status and inquiry follow-up. The developer maintains the website platform.',
    'ADDING OR UPDATING A LISTING',
    ...steps.map(([title, text], i) => i + 1 + '. ' + title + '\n' + text),
    'COMMON TASKS',
    ...common.map(([title, text]) => title + '\n' + text),
    'PROMOTION AND INQUIRIES',
    'Promotion templates use the details you entered. Review them before sharing. Draft or changed listings do not get a public page link until the published details match. Copy, download and print do not send or post anything.',
    'Website inquiry forms send each message to Brad’s email and keep a copy in the site’s private database. If sending is unavailable, visitors get an email draft to send themselves. Check the receiving inbox yourself, including junk mail.',
    'The studio manages your website listings. It does not update the MLS, provide a live MLS feed, or manage visitor accounts.',
    'Website: https://bradhazen.com/',
    'Studio: https://bradhazen.com/studio/'
  ].join('\n\n') + '\n';
export function studioGuide(cssName) {
  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex,nofollow"><title>Listing Studio Guide | Brad Hazen</title><link rel="icon" href="/favicon.svg" type="image/svg+xml"><link rel="stylesheet" href="/${cssName}"></head><body class="studio-body studio-guide-page"><a class="skip" href="#main">Skip to guide</a><header class="studio-header"><a href="/" class="studio-brand">Brad Hazen<small>Realty Pro, Inc.</small></a><span>Studio Guide</span><a href="/studio/">Back to Listing Studio</a></header><main id="main" class="studio-guide-main"><p class="eyebrow">Your operating guide</p><h1>Run your own listing workspace</h1><p class="section-lead">You manage the properties and client conversations. Your developer maintains the website platform.</p><div class="guide-actions"><a class="button" href="/studio/guide/listing-studio-guide.txt" download>Download Guide</a><p>Use your browser’s Print command to keep a paper or PDF copy.</p></div><nav class="page-sections" aria-label="Guide sections"><span>In this guide</span><a href="#listing-workflow">Add or update</a><a href="#listing-tasks">Common tasks</a><a href="#listing-promotion">Promotion and inquiries</a></nav><aside class="studio-notice"><strong>Save keeps edits private. Publish changes the website.</strong> This workspace manages your manually maintained website listings. It does not update the MLS.</aside><section id="listing-workflow" class="studio-guide-section" aria-labelledby="workflow-heading"><h2 id="workflow-heading">From draft to published listing</h2><ol class="studio-guide-steps">${steps.map(([title, text]) => `<li><h3>${title}</h3><p>${text}</p></li>`).join('')}</ol></section><section id="listing-tasks" class="studio-guide-section" aria-labelledby="tasks-heading"><h2 id="tasks-heading">Common tasks and troubleshooting</h2>${common.map(([title, text]) => `<details class="studio-guide-question"><summary>${title}</summary><p>${text}</p></details>`).join('')}</section><section id="listing-promotion" class="studio-guide-section" aria-labelledby="promotion-guide-heading"><h2 id="promotion-guide-heading">Promotion and inquiries</h2><p>More actions → Prepare Promotion Kit creates captions, posts, buyer emails, handoff copy, a launch brief, agent outreach and a seller update outline from your entered property details.</p><ul><li>Review facts, permissions and bracketed prompts before using a template.</li><li>Draft or changed listings do not receive a public page link until the published details match.</li><li>Copy, download and print do not send messages or publish posts.</li></ul><p>Website inquiry forms send each message to Brad’s email and keep a copy in the site’s private database. If sending is unavailable, visitors get an email draft to send themselves. Check the receiving inbox yourself, including junk mail.</p><p>Full property search and listing details open on Brad’s Realty Pro website. Follow Up Boss lead assignment is awaiting verification.</p></section><aside class="studio-guide-support"><h2>Your role after handoff</h2><p>Keep listing facts, availability, photos and permissions current. Your developer handles technical issues and separately agreed platform changes. Keep original photos and your own copies of important property information.</p><a href="/studio/">Return to Listing Studio →</a></aside></main></body></html>`;
}
