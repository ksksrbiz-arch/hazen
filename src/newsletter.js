for (const form of document.querySelectorAll('[data-newsletter]')) {
  const leave = form.dataset.newsletter === 'leave',
    status = form.parentElement.querySelector('.newsletter-status');
  const token = leave ? location.hash.slice(1) : '';
  if (leave) {
    if (!/^[a-f0-9-]{36}$/.test(token)) {
      status.textContent = 'Open the link in your newsletter or contact Brad below.';
      continue;
    }
    form.hidden = false;
  }
  form.addEventListener('submit', async event => {
    event.preventDefault();
    const button = form.querySelector('button');
    if (button.disabled) return;
    button.disabled = true;
    status.textContent = leave ? 'Updating your subscription…' : 'Saving your signup…';
    try {
      const response = await fetch(leave ? '/api/newsletter/leave' : form.action, {
        method: 'POST',
        headers: {Accept: 'application/json'},
        body: leave ? new URLSearchParams({token}) : new URLSearchParams(new FormData(form))
      });
      const {message} = await response.json();
      status.textContent = message;
      if (response.ok) {
        form.reset();
        form.hidden = true;
        if (leave) history.replaceState(null, '', location.pathname);
        status.focus();
      }
    } catch {
      status.textContent = 'We couldn’t confirm that request. Please try again.';
    } finally {
      button.disabled = false;
    }
  });
}
