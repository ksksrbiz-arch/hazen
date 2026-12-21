import {inquiryRequest} from '../../../server/inquiry.js';
export function onRequest(context) {
  return inquiryRequest(context);
}
