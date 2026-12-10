import {searchDomain} from './property-search.mjs';

const sources = [
  {name: 'Realty Pro', label: 'Brad’s brokerage', url: searchDomain + '/'},
  {name: 'RMLS', label: 'Regional listing service', url: 'https://rmlscentral.com/our-story/'},
  {
    name: 'WA DOL',
    label: 'Broker license lookup',
    url: 'https://dol.wa.gov/professional-licenses/look-status-business-or-professional-license'
  }
];

export const brokerSources = `<nav class="broker-sources" aria-label="Brokerage and public records">${sources
  .map(
    ({name, label, url}) =>
      `<a href="${url}"><span class="source-label">${label}</span><strong>${name}</strong><span class="source-arrow" aria-hidden="true"></span></a>`
  )
  .join('')}</nav>`;
