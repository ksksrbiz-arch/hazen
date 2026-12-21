import {contact} from '../src/contact.js';
import {sellerGoals, sellerPropertyTypes} from '../src/inquiry-model.js';
const e = value =>
  String(value ?? '').replace(
    /[&<>"']/g,
    c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'})[c]
  );

// Submits to /api/inquiry; src/site.js falls back to an email draft whenever the server cannot confirm delivery.
export function inquiry(kind, property = null) {
  const interest =
    kind === 'buy'
      ? 'Buying a home'
      : kind === 'sell'
        ? 'Selling a home'
        : kind === 'assessment'
          ? 'A home assessment'
          : kind === 'property'
            ? property?.status === 'Active'
              ? 'Request a showing'
              : 'A property inquiry'
            : '';
  const focused = ['buy', 'sell', 'assessment'].includes(kind);
  const address = ['sell', 'assessment', 'property'].includes(kind);
  return `<section id="inquiry" class="inquiry-panel" aria-labelledby="inquiry-heading">
 <div class="inquiry-intro"><p class="eyebrow">Connect with Brad</p><h2 id="inquiry-heading" tabindex="-1">${kind === 'assessment' ? 'Request a home assessment' : kind === 'property' ? 'Ask about this property' : kind === 'sell' ? 'Plan a walk-through with Brad' : kind === 'buy' ? 'Send me the place you’re considering' : 'Tell Brad about your plans'}</h2>
 <p>Your message goes to Brad Hazen at Realty Pro, Inc. If sending is unavailable, you can send it from your own email app instead.</p><p class="inquiry-context" data-inquiry-context hidden></p>
 <ol class="inquiry-steps"><li>Tell Brad what you have in mind.</li><li>Send your message to Brad from this page.</li><li>Brad replies to the email address you give.</li></ol>
 <div class="inquiry-direct"><span>Prefer to connect directly?</span><a href="${contact.phoneHref}">Call ${contact.phone}</a><a href="${contact.emailHref}">${contact.email}</a></div><noscript><p>Use the call or email links above to contact Brad. Sending a message with the form requires JavaScript.</p></noscript></div>
 <form class="inquiry-form" data-inquiry="${kind}" inert><p class="inquiry-stage-label">Step 1 · Your details</p><p class="required-note">Fields marked * are required. Other details are optional.</p><section class="inquiry-errors" data-inquiry-errors role="alert" hidden aria-labelledby="inquiry-errors-heading"><h3 id="inquiry-errors-heading">A few details need attention.</h3><p data-inquiry-error-count></p><ul data-inquiry-error-list></ul></section>
 <fieldset><legend>Your contact details</legend><div class="inquiry-fields">
 <div class="inquiry-field inquiry-trap" aria-hidden="true"><label for="inquiry-company-url">Leave this field empty</label><input id="inquiry-company-url" name="company_url" tabindex="-1" autocomplete="off"></div>
 <div class="inquiry-field"><label for="inquiry-name">Your name *</label><input id="inquiry-name" name="name" autocomplete="name" maxlength="100" required></div>
 <div class="inquiry-field"><label for="inquiry-email">Email address *</label><input id="inquiry-email" name="email" type="email" autocomplete="email" maxlength="150" required></div></div></fieldset>
 <fieldset><legend>Your plans</legend><div class="inquiry-fields">
 <div class="inquiry-field" ${focused ? 'hidden' : ''}><label for="inquiry-interest">I’m interested in *</label><select id="inquiry-interest" name="interest" required><option value="" ${!interest ? 'selected' : ''}>Choose a topic</option>${['Selling a home', 'A home assessment', 'Buying a home', 'Request a showing', 'A property inquiry', 'Other questions'].map(value => `<option ${interest === value ? 'selected' : ''}>${value}</option>`).join('')}</select></div>
 <div class="inquiry-field"><label for="inquiry-location" data-location-label>${address ? 'Property address' + (kind === 'assessment' ? ' *' : ' (optional)') : kind === 'buy' ? 'Listing link or street address (optional)' : 'Property or community (optional)'}</label><input id="inquiry-location" name="location" autocomplete="off" maxlength="200" value="${e(property?.address)}" ${kind === 'assessment' ? 'required' : ''} aria-describedby="location-hint"><small id="location-hint">${address ? 'Include the city, if you know it.' : kind === 'buy' ? 'Share the places you are considering.' : 'Add a place or property, if relevant.'}</small></div>
 <div class="inquiry-field full"><label for="inquiry-message">What would you like Brad to know? (optional)</label><textarea id="inquiry-message" name="message" rows="4" maxlength="1500" placeholder="${kind === 'buy' ? 'What would you like me to check before we visit?' : kind === 'sell' ? 'What might a buyer miss on a first walk?' : kind === 'assessment' ? 'What makes your place different from others nearby?' : 'Share your priorities, questions, or property details.'}"></textarea></div></div>
 <details class="inquiry-options seller-context" ${['sell', 'assessment'].includes(kind) ? '' : 'hidden'}><summary>Add property details (optional)</summary><p class="seller-context-hint">Choose what you’d like to discuss and a few details about the property. You can leave these blank.</p><div class="inquiry-fields"><div class="inquiry-field"><label for="inquiry-seller-goal">Conversation focus (optional)</label><select id="inquiry-seller-goal" name="sellerGoal"><option value="">Choose a focus</option>${sellerGoals.map(value => `<option>${e(value)}</option>`).join('')}</select></div><div class="inquiry-field"><label for="inquiry-property-type">Property type (optional)</label><select id="inquiry-property-type" name="propertyType"><option value="">Choose a property type</option>${sellerPropertyTypes.map(value => `<option>${e(value)}</option>`).join('')}</select></div><div class="inquiry-field full"><label for="inquiry-property-features">Features or recent improvements (optional)</label><textarea id="inquiry-property-features" name="propertyFeatures" rows="3" maxlength="600" placeholder="For example: outdoor space, an updated kitchen, or a distinctive layout."></textarea></div></div></details>
 <details class="inquiry-options"><summary>Add a phone number and timing (optional)</summary><div class="inquiry-fields">
 <div class="inquiry-field"><label for="inquiry-phone">Phone (optional)</label><input id="inquiry-phone" name="phone" type="tel" autocomplete="tel" maxlength="40"></div>
 <div class="inquiry-field"><label for="inquiry-timing">Timing (optional)</label><select id="inquiry-timing" name="timing"><option>Just exploring</option><option>Within 3 months</option><option>3–6 months</option><option>6 months or later</option></select></div></div></details></fieldset>
 <div class="inquiry-submit"><button class="button" type="submit" disabled>Send to Brad →</button><p class="form-note">Your details go to Brad and are kept so he can follow up. If sending is unavailable, you’ll get an email draft to send yourself. <a href="/privacy/">Privacy information</a></p></div>
 <p class="form-status" role="status" aria-live="polite"></p>
 <section class="inquiry-sent-panel" data-inquiry-sent hidden aria-labelledby="sent-heading"><h3 id="sent-heading" tabindex="-1">Your message was sent to Brad</h3><p>Brad will reply to <strong data-sent-email></strong>. You can also call ${contact.phone}.</p><button type="button" class="send-another">Send another message</button></section>
 <section class="email-backup" hidden aria-labelledby="draft-heading"><p class="inquiry-stage-label">Step 2 · Review your message</p><h3 id="draft-heading" tabindex="-1">Review your email draft</h3><p>To: <strong>${contact.email}</strong></p><p data-email-subject></p><label for="prepared-message">Prepared message</label><textarea id="prepared-message" readonly rows="8"></textarea><div class="draft-actions"><a class="button" data-open-email href="${contact.emailHref}">Open Draft in Email</a><button type="button" class="copy-message">Copy Message</button><button type="button" class="edit-inquiry">Edit Details</button></div><p class="form-note">Opening a draft does not send it. Send it from your email application. If no draft opens, copy the message into an email to Brad.</p></section>
 </form></section>`;
}
