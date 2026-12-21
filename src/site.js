const serviceBar = document.querySelector('.service-mobile-action');
if (serviceBar && 'IntersectionObserver' in window) {
  const hero = document.querySelector('.service-hero'),
    inquiryPanel = document.querySelector('#inquiry');
  const update = () => {
    serviceBar.hidden =
      hero.getBoundingClientRect().bottom > 0 || inquiryPanel.getBoundingClientRect().top < innerHeight;
  };
  const observer = new IntersectionObserver(update);
  observer.observe(hero);
  observer.observe(inquiryPanel);
}

const menu = document.querySelector('.mobile-nav');
if (menu) {
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && menu.open) {
      menu.open = false;
      menu.querySelector('summary').focus();
    }
  });
  document.addEventListener('click', event => {
    if (menu.open && !menu.contains(event.target)) menu.open = false;
  });
  menu.querySelectorAll('a').forEach(link =>
    link.addEventListener('click', () => {
      menu.open = false;
    })
  );
  // Close only when focus is moving to a known element outside the menu. During a mouse press on a menu
  // link the browser reports no destination yet, and closing then would hide the link before the click lands.
  menu.addEventListener('focusout', event => {
    if (event.relatedTarget && !menu.contains(event.relatedTarget)) menu.open = false;
  });
  window.matchMedia('(min-width: 1151px)').addEventListener('change', event => {
    if (event.matches) menu.open = false;
  });
}

// Inquiries are sent to /api/inquiry. If sending is unavailable, the visitor gets an email draft instead; nothing is claimed as sent unless the server confirms it.
document.querySelectorAll('[data-inquiry]').forEach(form => {
  const backup = form.querySelector('.email-backup'),
    status = form.querySelector('.form-status'),
    copyButton = form.querySelector('.copy-message');
  const interest = form.elements.interest,
    location = form.elements.location,
    sellerContext = form.querySelector('.seller-context');
  const errorsPanel = form.querySelector('[data-inquiry-errors]');
  let validationAttempted = false,
    lastIssuesSignature = '';
  const stepItems = [...form.closest('.inquiry-panel').querySelectorAll('.inquiry-steps li')];
  const setInquiryStage = stage =>
    stepItems.forEach((item, i) => {
      if (i === stage - 1) item.setAttribute('aria-current', 'step');
      else item.removeAttribute('aria-current');
    });
  const errorFor = field => {
    if (field.disabled) return '';
    if (field.required && !field.value.trim())
      return (
        {
          name: 'Enter your name.',
          email: 'Enter your email address.',
          interest: 'Choose a topic for your conversation.',
          location: 'Enter the property address for your assessment.'
        }[field.name] || 'Complete this field.'
      );
    if (!field.checkValidity())
      return field.type === 'email'
        ? 'Enter a valid email address, such as name@example.com.'
        : 'Check this field before continuing.';
    return '';
  };
  const renderInquiryErrors = () => {
    const issues = [];
    for (const field of form.querySelectorAll(
      '.inquiry-fields input,.inquiry-fields select,.inquiry-fields textarea'
    )) {
      const message = validationAttempted ? errorFor(field) : '',
        wrapper = field.closest('.inquiry-field'),
        id = field.id + '-error';
      let note = wrapper.querySelector('.inquiry-field-error');
      if (!note) {
        note = document.createElement('p');
        note.className = 'inquiry-field-error';
        note.id = id;
        wrapper.append(note);
      }
      if (note.textContent !== message) note.textContent = message;
      note.hidden = !message;
      const described = (field.getAttribute('aria-describedby') || '')
        .split(/\s+/)
        .filter(value => value && value !== id);
      if (message) {
        field.setAttribute('aria-invalid', 'true');
        described.push(id);
        issues.push({field, message});
      } else field.removeAttribute('aria-invalid');
      if (described.length) field.setAttribute('aria-describedby', described.join(' '));
      else field.removeAttribute('aria-describedby');
    }
    const signature = JSON.stringify(issues.map(({field, message}) => [field.id, message]));
    const list = errorsPanel.querySelector('[data-inquiry-error-list]');
    if (signature !== lastIssuesSignature) {
      list.replaceChildren();
      for (const {field, message} of issues) {
        const row = document.createElement('li'),
          link = document.createElement('a');
        link.href = '#' + field.id;
        link.textContent = message;
        link.addEventListener('click', event => {
          event.preventDefault();
          field.focus();
        });
        row.append(link);
        list.append(row);
      }
      lastIssuesSignature = signature;
    }
    const count = errorsPanel.querySelector('[data-inquiry-error-count]'),
      countText =
        issues.length +
        ' ' +
        (issues.length === 1 ? 'field needs' : 'fields need') +
        ' a quick check. Your other details are still here.';
    if (count.textContent !== countText) count.textContent = countText;
    errorsPanel.hidden = !issues.length;
    if (validationAttempted) {
      const feedback = issues.length
        ? 'Review the highlighted fields to send your message. Nothing has been sent.'
        : 'Your details are ready to review. Nothing has been sent.';
      if (status.textContent !== feedback) status.textContent = feedback;
    }
    return issues;
  };
  setInquiryStage(1);

  if (form.dataset.inquiry === 'contact' && !interest.value) {
    const startingPoint = communityInquiryContext(window.location.search, inquiryCommunities);
    if (startingPoint) {
      interest.value = startingPoint.interest;
      if (!location.value) location.value = startingPoint.location;
      const context = form.closest('.inquiry-panel')?.querySelector('[data-inquiry-context]');
      if (context) {
        context.textContent =
          'Starting with ' + startingPoint.location + '. You can change the topic or location below.';
        context.hidden = false;
      }
    }
  }
  const goalLinks = [...document.querySelectorAll('[data-seller-goal]')];
  const syncGoal = () =>
    goalLinks.forEach(link => {
      if (interest.value === 'Selling a home' && link.dataset.sellerGoal === form.elements.sellerGoal.value)
        link.setAttribute('aria-current', 'true');
      else link.removeAttribute('aria-current');
    });
  const invalidateDraft = () => {
    if (!backup.hidden) {
      backup.hidden = true;
      form.classList.remove('reviewing-draft');
      setInquiryStage(1);
      backup.querySelector('[data-open-email]').removeAttribute('href');
      status.textContent = 'Your details changed. Review your draft again before opening an email.';
    }
  };
  const updateTopic = () => {
    const sellerRelated = ['Selling a home', 'A home assessment'].includes(interest.value);
    sellerContext.hidden = !sellerRelated;
    sellerContext.querySelectorAll('input,select,textarea').forEach(control => (control.disabled = !sellerRelated));
    syncGoal();
    const assessment = interest.value === 'A home assessment',
      address = assessment || ['Selling a home', 'Request a showing', 'A property inquiry'].includes(interest.value);
    location.required = assessment;
    location.setCustomValidity('');
    form.querySelector('[data-location-label]').textContent = address
      ? 'Property address' + (assessment ? ' *' : ' (optional)')
      : interest.value === 'Buying a home'
        ? form.dataset.inquiry === 'buy'
          ? 'Listing link or street address (optional)'
          : 'Preferred communities (optional)'
        : 'Property or community (optional)';
    form.querySelector('#location-hint').textContent = address
      ? 'Include the city, if you know it.'
      : interest.value === 'Buying a home'
        ? form.dataset.inquiry === 'buy'
          ? 'Paste the listing link or type an address. Still looking? You can describe the area.'
          : 'Share the places you are considering.'
        : 'Add a place or property, if relevant.';
  };
  interest.addEventListener('change', () => {
    invalidateDraft();
    updateTopic();
    if (validationAttempted) renderInquiryErrors();
  });
  updateTopic();
  goalLinks.forEach(link =>
    link.addEventListener('click', () => {
      if (!sellerGoals.includes(link.dataset.sellerGoal)) return;
      interest.value = 'Selling a home';
      form.elements.sellerGoal.value = link.dataset.sellerGoal;
      updateTopic();
      invalidateDraft();
      sellerContext.open = true;
      form.elements.name.focus({preventScroll: true});
    })
  );
  form.querySelector('button[type="submit"]').disabled = false;
  form.addEventListener('input', event => {
    if (event.target.matches('input,select,textarea')) event.target.setCustomValidity('');
    invalidateDraft();
    syncGoal();
    if (validationAttempted) renderInquiryErrors();
  });
  let sending = false;
  const submitButton = form.querySelector('button[type="submit"]'),
    sentPanel = form.querySelector('[data-inquiry-sent]');
  const showDraft = notice => {
    setInquiryStage(2);
    window.bradTrack?.('email_draft_ready', {form_type: form.dataset.inquiry});
    const data = new FormData(form);
    const value = key => String(data.get(key) || '').trim();
    const body = inquiryDraftBody(data);
    const href =
      contact.emailHref +
      '?subject=' +
      encodeURIComponent('Website inquiry: ' + value('interest')) +
      '&body=' +
      encodeURIComponent(body);
    backup.hidden = false;
    form.classList.add('reviewing-draft');
    copyButton.textContent = 'Copy Message';
    delete copyButton.dataset.confirmed;
    backup.querySelector('textarea').value = body;
    backup.querySelector('[data-open-email]').href = href;
    backup.querySelector('[data-email-subject]').textContent = 'Subject: Website inquiry: ' + value('interest');
    status.textContent = notice + ' Your draft is ready to review.';
    backup.querySelector('h3').focus({preventScroll: true});
    backup.scrollIntoView({
      block: 'start',
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth'
    });
  };
  // Cloudflare Turnstile spam check. Inert unless the server put a site key on the form (it does so only when the secret
  // and key are both configured). The token is single-use, so the widget is reset after every attempt.
  const siteKey = form.dataset.turnstileSitekey;
  let widgetId = null,
    token = '',
    failed = false,
    tokenWaiters = [],
    widgetReady = null;
  // A callback with a token, or a failure/expiry (''), ends any wait in progress.
  const settleToken = (value, error = false) => {
    token = value;
    failed = error;
    tokenWaiters.splice(0).forEach(resolve => resolve(value));
  };
  const loadWidget = () =>
    (widgetReady ||= new Promise(resolve => {
      const mount = () => {
        const box = document.createElement('div');
        box.className = 'inquiry-challenge';
        submitButton.before(box);
        try {
          widgetId = window.turnstile.render(box, {
            sitekey: siteKey,
            action: 'inquiry',
            appearance: 'interaction-only',
            callback: settleToken,
            'expired-callback': () => settleToken(''),
            'error-callback': () => settleToken('', true)
          });
          resolve(true);
        } catch {
          resolve(false);
        }
      };
      if (window.turnstile) return mount();
      const script = document.createElement('script');
      script.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';
      script.async = true;
      // A stalled third-party request must not leave the locked form waiting: give up after 10 s.
      const loadTimer = setTimeout(() => resolve(false), 10000);
      script.onload = () => {
        clearTimeout(loadTimer);
        mount();
      };
      script.onerror = () => {
        clearTimeout(loadTimer);
        resolve(false);
      };
      document.head.append(script);
    }));
  // Resolves with a token, or '' when the check cannot complete (blocked script, challenge failed, timeout).
  const challengeToken = async () => {
    if (!(await loadWidget())) return '';
    if (token || failed) return token;
    return new Promise(resolve => {
      const timer = setTimeout(() => resolve(''), 20000);
      tokenWaiters.push(value => {
        clearTimeout(timer);
        resolve(value);
      });
    });
  };
  const resetChallenge = () => {
    settleToken('');
    if (widgetId !== null) {
      try {
        window.turnstile.reset(widgetId);
      } catch {}
    }
  };
  if (siteKey) form.addEventListener('focusin', loadWidget, {once: true});
  // 'sent' only when the server confirms delivery. 'busy' and 'unavailable' are known non-sends; 'unconfirmed'
  // (timeout, dropped connection) may still have been delivered, so the page must not claim nothing was sent.
  const sendInquiry = async fields => {
    const controller = new AbortController(),
      timer = setTimeout(() => controller.abort(), 15000);
    try {
      const response = await fetch('/api/inquiry', {
        method: 'POST',
        headers: {'Content-Type': 'application/x-www-form-urlencoded', Accept: 'application/json'},
        body: fields,
        signal: controller.signal
      });
      if (response.ok) return 'sent';
      return response.status === 429
        ? 'busy'
        : response.status === 503
          ? 'unavailable'
          : response.status === 403
            ? 'refused'
            : 'unconfirmed';
    } catch {
      return 'unconfirmed';
    } finally {
      clearTimeout(timer);
    }
  };
  form.addEventListener('submit', async event => {
    event.preventDefault();
    if (sending) return;
    validationAttempted = true;
    const issues = renderInquiryErrors();
    if (issues.length) {
      window.bradTrack?.('inquiry_validation_error', {count: issues.length, form_type: form.dataset.inquiry});
      status.textContent = 'Review the highlighted fields to send your message. Nothing has been sent.';
      issues[0].field.focus();
      return;
    }
    sending = true;
    submitButton.disabled = true;
    status.textContent = 'Sending your message…';
    // Details cannot change while the request is in flight, so the confirmation matches what was sent.
    const sentEmail = form.elements.email.value.trim();
    // Serialize before locking: disabled controls are left out of FormData.
    const fields = new URLSearchParams(new FormData(form));
    fields.set('formType', form.dataset.inquiry);
    const fieldsets = [...form.querySelectorAll('fieldset')];
    const wasDisabled = fieldsets.map(fieldset => fieldset.disabled);
    fieldsets.forEach(fieldset => (fieldset.disabled = true));
    let outcome = 'refused';
    if (siteKey) {
      const proof = await challengeToken();
      if (proof) {
        fields.set('cf-turnstile-response', proof);
        outcome = await sendInquiry(fields);
      }
      resetChallenge();
    } else outcome = await sendInquiry(fields);
    fieldsets.forEach((fieldset, i) => (fieldset.disabled = wasDisabled[i]));
    sending = false;
    submitButton.disabled = false;
    if (outcome === 'sent') {
      window.bradTrack?.('inquiry_submitted', {form_type: form.dataset.inquiry});
      sentPanel.querySelector('[data-sent-email]').textContent = sentEmail;
      form.classList.add('inquiry-sent');
      sentPanel.hidden = false;
      status.textContent = '';
      sentPanel.querySelector('h3').focus({preventScroll: true});
      return;
    }
    showDraft(
      outcome === 'busy'
        ? 'Too many messages were sent from this network recently. Nothing has been sent.'
        : outcome === 'unconfirmed'
          ? 'We could not confirm that your message went through, so it may already have reached Brad.'
          : outcome === 'refused'
            ? 'We could not verify this request from this page. Nothing has been sent.'
            : 'Your message could not be sent from this page. Nothing has been sent.'
    );
  });
  form.querySelector('.send-another').addEventListener('click', () => {
    form.reset();
    updateTopic();
    form.classList.remove('inquiry-sent');
    sentPanel.hidden = true;
    validationAttempted = false;
    setInquiryStage(1);
    status.textContent = '';
    form.elements.name.focus();
  });
  form.querySelector('.edit-inquiry').addEventListener('click', () => {
    backup.hidden = true;
    form.classList.remove('reviewing-draft');
    backup.querySelector('[data-open-email]').removeAttribute('href');
    setInquiryStage(1);
    validationAttempted = false;
    renderInquiryErrors();
    status.textContent = 'Update your details, then review the draft again.';
    form.elements.name.focus();
  });
  copyButton.addEventListener('click', async () => {
    const field = form.querySelector('.email-backup textarea');
    const draft = field.value;
    try {
      await navigator.clipboard.writeText(draft);
      if (backup.hidden || field.value !== draft) return;
      copyButton.textContent = 'Message copied';
      copyButton.dataset.confirmed = '';
      window.bradTrack?.('inquiry_copy', {form_type: form.dataset.inquiry});
      form.querySelector('.form-status').textContent =
        'Message copied. Paste it into an email to ' + contact.email + ' and send it.';
    } catch {
      if (backup.hidden || field.value !== draft) return;
      copyButton.textContent = 'Copy Message';
      delete copyButton.dataset.confirmed;
      field.focus();
      field.select();
      form.querySelector('.form-status').textContent =
        'Select and copy the prepared message, then paste it into your email.';
    }
  });
  form.noValidate = true;
  form.inert = false;
});

// Property tools enhance ordinary image links; the page remains usable without JavaScript.
const property = document.querySelector('[data-property]');
if (property) {
  const print = property.querySelector('[data-print-property]');
  print.hidden = false;
  print.addEventListener('click', () => window.print());
  if (property.dataset.preview !== 'true') {
    const share = property.querySelector('[data-share-property]'),
      message = property.querySelector('[data-share-status]'),
      fallback = property.querySelector('[data-share-fallback]');
    const url = window.location.origin + window.location.pathname,
      title = document.querySelector('h1').textContent;
    share.hidden = false;
    share.addEventListener('click', async () => {
      share.disabled = true;
      share.setAttribute('aria-busy', 'true');
      fallback.hidden = true;
      try {
        if (navigator.share) {
          await navigator.share({title, url});
          message.textContent = 'Listing shared.';
        } else {
          await navigator.clipboard.writeText(url);
          message.textContent = 'Listing link copied.';
        }
      } catch (error) {
        if (error.name !== 'AbortError') {
          try {
            await navigator.clipboard.writeText(url);
            message.textContent = 'Listing link copied.';
          } catch {
            fallback.hidden = false;
            const input = fallback.querySelector('input');
            input.value = url;
            input.focus();
            input.select();
            message.textContent = 'Copy the listing link below to share it.';
          }
        }
      } finally {
        share.disabled = false;
        share.removeAttribute('aria-busy');
        if (/shared|copied/.test(message.textContent)) {
          share.dataset.confirmed = '';
          setTimeout(() => delete share.dataset.confirmed, 1000);
        }
      }
    });
    const email = property.querySelector('[data-showing-email]');
    if (email) {
      const href = new URL(email.href);
      href.searchParams.set(
        'body',
        'I would like to ask about this property:\n' +
          title +
          '\n' +
          url +
          '\n\nMy preferred times:\nMy name:\nMy phone number:'
      );
      email.href = href.href;
    }
  }
  const links = [...property.querySelectorAll('[data-gallery-photo]')];
  if (links.length && typeof HTMLDialogElement !== 'undefined') {
    const dialog = document.createElement('dialog');
    dialog.className = 'photo-viewer';
    dialog.setAttribute('aria-label', 'Property photo viewer');
    dialog.innerHTML =
      '<div class="viewer-toolbar"><p class="viewer-count" role="status" aria-live="polite"></p><button type="button" class="viewer-close" autofocus>Close Photos</button></div><figure><img alt=""><figcaption></figcaption></figure><p class="viewer-error" role="status"></p><div class="viewer-navigation"><button type="button" class="viewer-prev" aria-label="Previous photo">← Previous</button><p>Use arrow keys to browse</p><button type="button" class="viewer-next" aria-label="Next photo">Next →</button></div>';
    document.body.append(dialog);
    const image = dialog.querySelector('img'),
      caption = dialog.querySelector('figcaption'),
      count = dialog.querySelector('.viewer-count'),
      error = dialog.querySelector('.viewer-error');
    let index = 0,
      opener = null,
      touch = null;
    const show = next => {
      index = (next + links.length) % links.length;
      const original = links[index].querySelector('img');
      error.textContent = '';
      image.alt = original.alt;
      image.src = links[index].href;
      caption.textContent = original.alt;
      count.textContent = 'Photo ' + (index + 1) + ' of ' + links.length;
    };
    image.addEventListener('error', () => {
      error.textContent = 'This photo could not load. Try another photo or close the viewer.';
    });
    dialog.querySelector('.viewer-close').addEventListener('click', () => dialog.close());
    for (const [selector, step] of [
      ['.viewer-prev', -1],
      ['.viewer-next', 1]
    ]) {
      const button = dialog.querySelector(selector);
      button.disabled = links.length < 2;
      button.addEventListener('click', () => show(index + step));
    }
    links.forEach((link, i) =>
      link.addEventListener('click', event => {
        if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || event.button !== 0) return;
        event.preventDefault();
        opener = link;
        show(i);
        dialog.showModal();
        document.body.classList.add('gallery-open');
      })
    );
    dialog.addEventListener('close', () => {
      document.body.classList.remove('gallery-open');
      opener?.focus();
    });
    dialog.addEventListener('click', event => {
      if (event.target !== dialog) return;
      const r = dialog.getBoundingClientRect();
      if (event.clientX < r.left || event.clientX > r.right || event.clientY < r.top || event.clientY > r.bottom)
        dialog.close();
    });
    dialog.addEventListener('keydown', event => {
      const next =
        event.key === 'ArrowRight'
          ? index + 1
          : event.key === 'ArrowLeft'
            ? index - 1
            : event.key === 'Home'
              ? 0
              : event.key === 'End'
                ? links.length - 1
                : null;
      if (next !== null) {
        event.preventDefault();
        show(next);
      }
    });
    image.addEventListener('pointerdown', event => {
      if (event.pointerType === 'touch') touch = {x: event.clientX, y: event.clientY, id: event.pointerId};
    });
    image.addEventListener('pointerup', event => {
      if (!touch || touch.id !== event.pointerId) return;
      const dx = event.clientX - touch.x,
        dy = event.clientY - touch.y;
      touch = null;
      if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.5) show(index + (dx < 0 ? 1 : -1));
    });
    image.addEventListener('pointercancel', () => {
      touch = null;
    });
  }
}

// A page-only worksheet: no account, storage, or network submission.
const worksheet = document.querySelector('[data-conversation-worksheet], [data-seller-worksheet]');
if (worksheet) {
  worksheet.classList.add('worksheet-enhanced');
  const checks = [...worksheet.querySelectorAll('input[type="checkbox"]')],
    notes = worksheet.querySelector('#worksheet-notes'),
    printNotes = worksheet.querySelector('[data-worksheet-print-notes]'),
    progress = worksheet.querySelector('[data-worksheet-progress]');
  const meter = worksheet.querySelector('[data-worksheet-meter]'),
    progressPanel = worksheet.querySelector('[data-worksheet-progress-panel]'),
    noteCount = worksheet.querySelector('[data-worksheet-note-count]'),
    sections = [...worksheet.querySelectorAll('.worksheet-card')].map(card => ({
      card,
      checks: [...card.querySelectorAll('input[type="checkbox"]')],
      count: card.querySelector('[data-worksheet-section-progress]')
    }));
  let worksheetExported = false;
  const updateWorksheet = () => {
    const reviewed = checks.filter(check => check.checked).length,
      progressText =
        reviewed +
        ' of ' +
        checks.length +
        ' prompts reviewed' +
        (reviewed === checks.length ? ' · Bring your questions to the conversation.' : '.');
    if (progress.textContent !== progressText) progress.textContent = progressText;
    if (meter) {
      meter.max = checks.length;
      if (meter.value !== reviewed) meter.value = reviewed;
      meter.setAttribute('aria-valuetext', reviewed + ' of ' + checks.length + ' prompts reviewed');
    }
    for (const section of sections) {
      const count = section.checks.filter(check => check.checked).length;
      section.card.classList.toggle('is-reviewed', count === section.checks.length);
      if (section.count) {
        const text = count + ' of ' + section.checks.length + ' reviewed';
        if (section.count.textContent !== text) section.count.textContent = text;
        section.count.hidden = false;
      }
    }
    if (noteCount) {
      noteCount.hidden = false;
      noteCount.textContent = notes.value.length + ' of ' + notes.maxLength.toLocaleString() + ' characters';
    }
    printNotes.textContent =
      notes.value.trim() || 'Questions / notes: __________________________________________________________';
  };
  worksheet.addEventListener('input', updateWorksheet);
  worksheet.addEventListener('change', updateWorksheet);
  window.addEventListener('pageshow', updateWorksheet);
  window.addEventListener('beforeprint', updateWorksheet);
  const printButton = worksheet.querySelector('[data-print-worksheet]'),
    resetButton = worksheet.querySelector('[data-reset-worksheet]'),
    undoButton = worksheet.querySelector('[data-undo-worksheet]'),
    downloadButton = worksheet.querySelector('[data-download-worksheet]'),
    feedback = worksheet.querySelector('[data-worksheet-feedback]');
  printButton.hidden = resetButton.hidden = progress.hidden = false;
  if (progressPanel) progressPanel.hidden = false;
  if (downloadButton) {
    downloadButton.hidden = false;
    downloadButton.textContent = 'Download My PDF';
    downloadButton.addEventListener('click', async () => {
      downloadButton.disabled = true;
      feedback.textContent = 'Preparing your PDF…';
      try {
        const {sellerPdf, buyerPdf} = await import('/assets/seller-pdf.js');
        const buyer = worksheet.dataset.worksheetKind === 'buyer';
        (buyer ? buyerPdf : sellerPdf)({
          groups: sections.map(({card, checks}) => ({
            title: card.querySelector('h3').textContent,
            items: checks.map(check => ({
              label: check.closest('label').querySelector('.worksheet-check-text').textContent,
              reviewed: check.checked
            }))
          })),
          notes: notes.value
        }).save(`brad-hazen-${buyer ? 'buyer' : 'seller'}-checklist.pdf`);
        window.bradTrack?.('worksheet_download', {action: 'pdf'});
        worksheetExported = true;
        feedback.textContent = 'Your PDF was downloaded with your checks and notes. Nothing was sent to Brad.';
      } catch {
        feedback.textContent =
          'The PDF could not be prepared. Try again, or use Print Checklist or Download Blank PDF.';
      } finally {
        downloadButton.disabled = false;
      }
    });
    worksheet.addEventListener('input', () => {
      if (worksheetExported)
        feedback.textContent = 'Your worksheet changed. Download it again to keep the latest checks and notes.';
      else if (feedback.textContent) feedback.textContent = '';
    });
  }
  printButton.addEventListener('click', () => {
    updateWorksheet();
    window.print();
  });
  let clearedPlan = null;
  const discardUndo = () => {
    clearedPlan = null;
    undoButton.hidden = true;
  };
  worksheet.addEventListener('input', discardUndo);
  resetButton.addEventListener('click', () => {
    if (!checks.some(check => check.checked) && !notes.value) {
      if (!clearedPlan) feedback.textContent = 'Your checklist is already clear.';
      return;
    }
    clearedPlan = {checked: checks.map(check => check.checked), notes: notes.value, exported: worksheetExported};
    checks.forEach(check => (check.checked = false));
    notes.value = '';
    worksheetExported = false;
    updateWorksheet();
    worksheet.dispatchEvent(new Event('worksheet-reset'));
    undoButton.hidden = false;
    undoButton.focus();
    feedback.textContent = 'Checks and notes cleared. Choose Undo clear to bring them back.';
  });
  undoButton.addEventListener('click', () => {
    if (!clearedPlan) return;
    checks.forEach((check, i) => (check.checked = clearedPlan.checked[i]));
    notes.value = clearedPlan.notes;
    worksheetExported = clearedPlan.exported;
    discardUndo();
    updateWorksheet();
    resetButton.focus();
    feedback.textContent = 'Your checks and notes are back.';
  });
  updateWorksheet();
}

const photoGuidePrint = document.querySelector('[data-print-guide]');
if (photoGuidePrint) {
  photoGuidePrint.hidden = false;
  photoGuidePrint.addEventListener('click', () => window.print());
}

// Filter the public guide hub in place; links remain available without JavaScript.
const resourceFinder = document.querySelector('[data-resource-finder]');
if (resourceFinder) {
  const search = resourceFinder.querySelector('#resource-search'),
    topic = resourceFinder.querySelector('#resource-topic'),
    count = resourceFinder.querySelector('[data-resource-count]'),
    empty = document.querySelector('[data-resource-empty]');
  const groups = [...document.querySelectorAll('.resource-group')].map(group => ({
    group,
    cards: [...group.querySelectorAll('.resource-card')].map(card => ({
      card,
      text: card.textContent.toLocaleLowerCase()
    }))
  }));
  const update = () => {
    const terms = search.value.trim().toLocaleLowerCase().split(/\s+/).filter(Boolean);
    let matches = 0;
    for (const {group, cards} of groups) {
      let visible = 0;
      for (const {card, text} of cards) {
        const show = (topic.value === 'all' || topic.value === group.id) && terms.every(term => text.includes(term));
        card.hidden = !show;
        if (show) visible++;
      }
      group.hidden = visible === 0;
      matches += visible;
    }
    empty.hidden = matches !== 0;
    count.textContent =
      matches + ' of ' + groups.reduce((total, {cards}) => total + cards.length, 0) + ' guides shown.';
  };
  resourceFinder.hidden = false;
  search.addEventListener('input', update);
  topic.addEventListener('change', update);
  resourceFinder.querySelector('[data-resource-clear]').addEventListener('click', () => {
    search.value = '';
    topic.value = 'all';
    update();
    search.focus();
  });
  const categoryLinks = document.querySelector('.page-sections');
  categoryLinks?.addEventListener('click', event => {
    const link = event.target.closest('a');
    if (!link) return;
    const category = link.getAttribute('href')?.slice(1);
    if (!groups.some(({group}) => group.id === category)) return;
    topic.value = category;
    search.value = '';
    update();
  });
  const followCategory = () => {
    const category = location.hash.slice(1);
    if (category && !groups.some(({group}) => group.id === category)) return;
    topic.value = category || 'all';
    search.value = '';
    update();
  };
  window.addEventListener('hashchange', followCategory);
  if (location.hash) followCategory();
  window.addEventListener('pageshow', update);
  update();
}

// Temporary shortlist of public community guides, with an allowlisted inquiry handoff.
const communityCompare = document.querySelector('[data-community-compare]');
if (communityCompare) {
  const choices = [...communityCompare.querySelectorAll('input[type="checkbox"]')],
    cards = [...communityCompare.querySelectorAll('[data-compare-card]')],
    status = communityCompare.querySelector('[data-compare-status]'),
    clear = communityCompare.querySelector('[data-compare-clear]'),
    contact = communityCompare.querySelector('[data-compare-contact]'),
    link = communityCompare.querySelector('[data-compare-inquiry]'),
    empty = communityCompare.querySelector('[data-compare-empty]');
  const update = () => {
    // Browser history can restore controls; keep the same three-community limit.
    const selected = choices.filter(choice => choice.checked);
    selected.slice(3).forEach(choice => (choice.checked = false));
    const slugs = selected.slice(0, 3).map(choice => choice.value);
    choices.forEach(choice => (choice.disabled = slugs.length === 3 && !choice.checked));
    cards.forEach(card => (card.hidden = !slugs.includes(card.dataset.compareCard)));
    status.textContent =
      slugs.length +
      ' of 3 communities selected.' +
      (slugs.length === 3 ? ' Uncheck one to choose a different area.' : '');
    clear.disabled = slugs.length === 0;
    empty.hidden = slugs.length !== 0;
    contact.hidden = slugs.length === 0;
    link.href = slugs.length
      ? '/contact/?communities=' + encodeURIComponent(slugs.join(',')) + '#inquiry'
      : '/contact/#inquiry';
  };
  communityCompare.hidden = false;
  const jump = document.querySelector('[data-compare-jump]');
  if (jump) jump.hidden = false;
  communityCompare.addEventListener('change', update);
  clear.addEventListener('click', () => {
    choices.forEach(choice => (choice.checked = false));
    update();
    choices[0]?.focus();
  });
  window.addEventListener('pageshow', update);
  update();
}

// Native question disclosures remain usable without JavaScript.
for (const faqSection of document.querySelectorAll('.faq-section')) {
  const toggle = faqSection.querySelector('[data-toggle-faq]'),
    answers = [...faqSection.querySelectorAll('#faq-answers details')];
  if (!toggle || !answers.length) continue;
  const update = () => {
    const label = answers.every(answer => answer.open) ? 'Hide All Answers' : 'Show All Answers';
    if (toggle.textContent !== label) toggle.textContent = label;
  };
  toggle.hidden = false;
  toggle.addEventListener('click', () => {
    const open = !answers.every(answer => answer.open);
    answers.forEach(answer => (answer.open = open));
    update();
  });
  answers.forEach(answer => answer.addEventListener('toggle', update));
  update();
}

// Keep the selected on-page link clear and let native anchors handle scrolling.
for (const sectionNav of document.querySelectorAll('.page-sections[aria-label="On this page"]')) {
  const entries = [...sectionNav.querySelectorAll('a[href^="#"]')]
    .map(link => ({link, target: document.getElementById(link.getAttribute('href').slice(1))}))
    .filter(entry => entry.target);
  const update = () =>
    entries.forEach(({link}) => {
      if (link.getAttribute('href') === window.location.hash) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
  entries.forEach(({target}) => {
    if (!target.hasAttribute('tabindex')) target.setAttribute('tabindex', '-1');
  });
  window.addEventListener('hashchange', update);
  update();
}

// Scroll reveal: only blocks that start below the fold are hidden, and only when motion is welcome.
const revealTargets =
  '.journey-grid a,.area-card,.inspiration-card,.process-grid article,.resource-card,.seller-feature figure';
if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const observer = new IntersectionObserver(
    entries =>
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        const block = entry.target;
        observer.unobserve(block);
        block.classList.add('is-visible');
        // Drop the helper classes once settled so hover transforms work again.
        setTimeout(() => block.classList.remove('reveal', 'is-visible'), 700);
      }),
    {rootMargin: '0px 0px -8% 0px'}
  );
  document.querySelectorAll(revealTargets).forEach(block => {
    if (block.getBoundingClientRect().top < window.innerHeight) return;
    block.classList.add('reveal');
    observer.observe(block);
  });
}

// Sandboxed provider frames have an opaque origin. Match the actual frame window,
// then accept only bounded layout data; never accept HTML or navigation commands.
// Parent-side recovery still works when the widget document never executes.
document.querySelectorAll('.brad-listings-frame').forEach(frame => {
  const shell = frame.closest('.listing-experience');
  const status = shell.querySelector('[data-gallery-status]');
  const retry = shell.querySelector('[data-gallery-retry]');
  const placeholder = shell.querySelector('[data-gallery-placeholder]');
  let timer,
    started = false,
    state = 'waiting';
  const display = next => {
    state = next;
    status.hidden = next === 'ready';
    placeholder.hidden = next !== 'loading';
    retry.hidden = !['unavailable', 'offline', 'empty'].includes(next);
    frame.hidden = ['unavailable', 'offline', 'empty'].includes(next);
    shell.dataset.galleryState = next;
    status.textContent =
      next === 'offline'
        ? 'You appear to be offline. Reconnect, then try the listings again.'
        : next === 'empty'
          ? 'No featured listings were returned. Contact Brad for current availability.'
          : next === 'unavailable'
            ? 'The listing service is taking longer than expected. Try again, open the direct listing links below, or contact Brad.'
            : 'Loading Brad’s listings…';
    if (next !== 'loading') clearTimeout(timer);
    if (next === 'unavailable') shell.querySelector('details').open = true;
  };
  const start = () => {
    started = true;
    clearTimeout(timer);
    display(navigator.onLine === false ? 'offline' : 'loading');
    if (state === 'loading') timer = setTimeout(() => display('unavailable'), 20000);
  };
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      entries => {
        if (entries.some(entry => entry.isIntersecting)) {
          if (!started) start();
          observer.disconnect();
        }
      },
      {rootMargin: '800px'}
    );
    observer.observe(shell);
  } else start();
  retry.addEventListener('click', () => {
    start();
    if (state === 'loading') {
      frame.src = '/listing-widget/';
      status.tabIndex = -1;
      status.focus({preventScroll: true});
    }
  });
  window.addEventListener('offline', () => {
    if (state === 'loading') display('offline');
  });
  window.addEventListener('online', () => {
    if (state === 'offline') status.textContent = 'Your connection is back. Try loading the listings again.';
  });
  window.addEventListener('message', event => {
    if (
      event.source !== frame.contentWindow ||
      event.data?.type !== 'brad-listing-gallery' ||
      !Number.isFinite(event.data.height)
    )
      return;
    if (!['ready', 'loading', 'unavailable', 'empty'].includes(event.data.state)) return;
    if (event.data.state === 'loading') {
      if (!started) start();
      return;
    }
    started = true;
    if (event.data.state === 'ready') frame.style.height = Math.min(5000, Math.max(180, event.data.height + 8)) + 'px';
    display(event.data.state);
  });
});

// Search controls live in their own sandbox; only its exact window may resize this frame.
window.addEventListener('message', event => {
  if (event.data?.type !== 'brad-property-search') return;
  const frame = document.querySelector('.property-search-frame');
  if (!frame || event.source !== frame.contentWindow || !Number.isFinite(event.data.height)) return;
  frame.style.height = Math.min(24000, Math.max(400, event.data.height)) + 'px';
});
// Guided preparation keeps the full worksheet available for printing and review.
if (worksheet) {
  const cards = [...worksheet.querySelectorAll('.worksheet-card')];
  const nav = worksheet.querySelector('.worksheet-topic-nav');
  const links = [...nav.querySelectorAll('a[href^="#worksheet-section-"]')];
  const controls = document.createElement('div');
  controls.className = 'planning-controls';
  controls.innerHTML =
    '<button type="button" data-plan-back>Previous step</button><p data-plan-position role="status" aria-live="polite"></p><button type="button" data-plan-next>Next step →</button><button type="button" data-plan-all>View all steps</button>';
  worksheet.querySelector('.worksheet-grid').after(controls);
  let step = Math.max(
      0,
      cards.findIndex(card => '#' + card.id === location.hash)
    ),
    all = false;
  const showStep = (focus = false) => {
    worksheet.classList.toggle('planning-guided', !all);
    cards.forEach((card, i) => card.classList.toggle('planning-current', i === step));
    links.forEach((link, i) => {
      if (!all && i === step) link.setAttribute('aria-current', 'step');
      else link.removeAttribute('aria-current');
    });
    controls.querySelector('[data-plan-position]').textContent = all
      ? 'Your complete plan'
      : 'Step ' + (step + 1) + ' of ' + cards.length;
    controls.querySelector('[data-plan-back]').disabled = all || step === 0;
    controls.querySelector('[data-plan-next]').disabled = all;
    controls.querySelector('[data-plan-next]').textContent =
      step === cards.length - 1 ? 'Review your plan →' : 'Next step →';
    controls.querySelector('[data-plan-all]').textContent = all ? 'Return to guided steps' : 'View all steps';
    if (!all && nav.scrollWidth > nav.clientWidth) {
      const bounds = nav.getBoundingClientRect();
      const active = links[step].getBoundingClientRect();
      if (active.left < bounds.left) nav.scrollLeft += active.left - bounds.left;
      else if (active.right > bounds.right) nav.scrollLeft += active.right - bounds.right;
    }
    if (focus) {
      const target = cards[all ? 0 : step];
      target.focus({preventScroll: true});
      target.scrollIntoView({block: 'start', behavior: 'instant'});
    }
  };
  links.forEach((link, i) =>
    link.addEventListener('click', event => {
      event.preventDefault();
      step = i;
      all = false;
      showStep(true);
    })
  );
  controls.querySelector('[data-plan-back]').addEventListener('click', () => {
    step = Math.max(0, step - 1);
    showStep(true);
  });
  controls.querySelector('[data-plan-next]').addEventListener('click', () => {
    if (step === cards.length - 1) all = true;
    else step++;
    showStep(true);
  });
  controls.querySelector('[data-plan-all]').addEventListener('click', () => {
    all = !all;
    showStep(true);
  });
  worksheet.addEventListener('worksheet-reset', () => {
    step = 0;
    all = false;
    showStep();
    if (location.hash.startsWith('#worksheet-section-'))
      history.replaceState(history.state, '', location.pathname + location.search + '#worksheet-section-0');
  });
  window.addEventListener('hashchange', () => {
    const target = cards.findIndex(card => '#' + card.id === location.hash);
    if (target < 0) return;
    step = target;
    all = false;
    showStep(true);
  });
  showStep();
}
const shotPlan = document.querySelector('.photo-shot-grid');
if (shotPlan) {
  const status = document.createElement('p');
  status.className = 'photo-plan-status';
  status.setAttribute('role', 'status');
  status.setAttribute('aria-live', 'polite');
  shotPlan.before(status);
  for (const item of shotPlan.querySelectorAll('li')) {
    const label = document.createElement('label'),
      check = document.createElement('input'),
      text = document.createElement('span');
    check.type = 'checkbox';
    text.textContent = item.textContent;
    label.append(check, text);
    item.replaceChildren(label);
  }
  const update = () => {
    status.textContent =
      shotPlan.querySelectorAll('input:checked').length +
      ' views selected for your photo conversation. Selections stay on this page; print to keep them.';
  };
  shotPlan.addEventListener('change', update);
  update();
}

const fieldGuide = document.querySelector('.field-guide');
if (fieldGuide) {
  const themeButton = fieldGuide.querySelector('.guide-theme-toggle');
  const systemDark = window.matchMedia('(prefers-color-scheme: dark)');
  let choice;
  try {
    choice = localStorage.getItem('hazen-guide-theme');
  } catch {}
  function applyGuideTheme() {
    const dark = choice === 'dark' || (choice !== 'light' && systemDark.matches);
    fieldGuide.classList.toggle('night-reading', dark);
    themeButton.setAttribute('aria-pressed', String(dark));
  }
  applyGuideTheme();
  themeButton.hidden = false;
  systemDark.addEventListener('change', applyGuideTheme);
  themeButton.addEventListener('click', () => {
    choice = fieldGuide.classList.contains('night-reading') ? 'light' : 'dark';
    applyGuideTheme();
    try {
      localStorage.setItem('hazen-guide-theme', choice);
    } catch {}
  });

  const progress = fieldGuide.querySelector('.guide-progress');
  const fill = progress.firstElementChild;
  const contents = [...fieldGuide.querySelectorAll('.field-guide-contents a')].map(link => ({
    link,
    section: document.getElementById(link.hash.slice(1))
  }));
  let activeLink;
  let scheduled = false;
  function updateReadingPosition() {
    scheduled = false;
    const bounds = fieldGuide.getBoundingClientRect();
    const fraction = Math.min(1, Math.max(0, -bounds.top / Math.max(1, bounds.height - innerHeight)));
    fill.style.transform = 'scaleX(' + fraction + ')';
    const threshold = Math.min(180, innerHeight * 0.3);
    const current = contents.findLast(item => item.section.getBoundingClientRect().top <= threshold)?.link;
    if (current !== activeLink) {
      activeLink?.removeAttribute('aria-current');
      current?.setAttribute('aria-current', 'location');
      activeLink = current;
    }
  }
  function scheduleReadingPosition() {
    if (scheduled) return;
    scheduled = true;
    requestAnimationFrame(updateReadingPosition);
  }
  progress.hidden = false;
  updateReadingPosition();
  window.addEventListener('scroll', scheduleReadingPosition, {passive: true});
  window.addEventListener('resize', scheduleReadingPosition);
  new ResizeObserver(scheduleReadingPosition).observe(fieldGuide);
}
