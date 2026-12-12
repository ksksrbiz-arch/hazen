// Shared browser code for the two isolated Realty Pro widgets.
export const listingCardClient = `
function decorateListingCard(card) {
  const photo = card.querySelector('a[href]');
  const address = card.querySelector('.gallery-card-b-address-block');
  if (!photo || !address) return;
  const addressText = address.innerText.trim().split(/\\s+/).join(' ');
  const badge = photo.querySelector('.listing-status-flag')?.textContent.trim();
  photo.target = '_blank';
  photo.rel = 'noopener';
  photo.setAttribute('aria-label', (badge ? badge + ' · ' : '') + 'View property details for ' + addressText + ' (opens in a new tab)');
  const map = card.querySelector('button.card-icon');
  if (map) map.setAttribute('aria-label', 'Switch photo and map for ' + addressText);
  let detail = card.querySelector('.gallery-detail-link');
  if (!detail) {
    detail = document.createElement('a');
    detail.className = 'gallery-detail-link';
    detail.target = '_blank';
    detail.rel = 'noopener';
    detail.textContent = 'View property details ↗';
    card.querySelector('.gallery-card-b').append(detail);
  }
  detail.href = photo.href;
  // Land and commercial records report 0 beds, baths and square feet; hide those empty facts, keep price.
  card.querySelectorAll('.info-block').forEach(block => {
    const label = block.querySelector('.label')?.textContent.trim().toLowerCase() || '';
    const value = block.textContent.replace(block.querySelector('.label')?.textContent || '', '').trim();
    if (/^(beds?|baths?|sq\\.?\\s*ft\\.?|sqft)$/.test(label) && /^0(\\.0+)?$/.test(value)) block.dataset.zeroValue = '';
  });
  detail.setAttribute('aria-label', detail.textContent + ' for ' + addressText + ' (opens in a new tab)');
}
`;
