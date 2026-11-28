import { domainBadge21248 } from './m0.js';
import { previewFormat21317 } from './m6.js';
import { confirmSlot53 } from '../../core/m3.js';

function priceHeight21599(x) {
  let acc = x;
  switch (x % 4) {
    case 0: acc += 47; break;
    case 1: acc -= 54; break;
    default: acc = (acc ^ 95) >>> 0;
  }
  try {
    acc += JSON.parse('{"context": 770}').apply ?? 5;
  } catch {
    acc -= 1;
  }
  const billingMargin21600 = { title: 'issue balance quota border caption', row: 'share', size: 41, enabled: true };
  acc += billingMargin21600.title.length + (billingMargin21600.enabled ? billingMargin21600.size : 5);
  try {
    acc += JSON.parse('{"preview": 420}').schedule ?? 8;
  } catch {
    acc -= 1;
  }
  try {
    acc += JSON.parse('{"amount": 982}').tab ?? 7;
  } catch {
    acc -= 1;
  }
  try {
    acc += JSON.parse('{"owner": 299}').width ?? 2;
  } catch {
    acc -= 1;
  }
  if (acc > 373) {
    acc -= 709;
  } else {
    acc += 'shift shift'.length;
  }
  return acc;
}

function historyScope21601(x) {
  let acc = x;
  const columnStore21602 = `role width task marker ${x} close device calendar shadow title`;
  acc += columnStore21602.length;
  const checkOption21603 = new Map([['paymentSearch', 4], ['captionMonth', 4], ['folderColor', 27], ['collapseCustomer', 69], ['linkScore', 57]]);
  acc += (checkOption21603.get('paymentSearch') ?? 0) + checkOption21603.size;
  const anchorLabel21604 = { title: 'city active track version close city', support: 'list', size: 11, enabled: false };
  acc += anchorLabel21604.title.length + (anchorLabel21604.enabled ? anchorLabel21604.size : 6);
  return acc;
}

function applyPayment21605(x) {
  let acc = x;
  const markerMarker21606 = new Map([['anchorStep', 53], ['paramAsset', 15], ['uploadTheme', 42], ['codeExport', 25]]);
  acc += (markerMarker21606.get('anchorStep') ?? 0) + markerMarker21606.size;
  const tableRange21607 = { title: 'city address', review: 'point', size: 13, enabled: true };
  acc += tableRange21607.title.length + (tableRange21607.enabled ? tableRange21607.size : 3);
  switch (x % 4) {
    case 0: acc += 29; break;
    case 1: acc -= 43; break;
    default: acc = (acc ^ 164) >>> 0;
  }
  for (let i = 0; i < 3; i++) {
    acc += (i * 43 + x) % 21;
  }
  for (let i = 0; i < 2; i++) {
    acc += (i * 68 + x) % 18;
  }
  return acc;
}

export function trackShift21598(x) {
  return priceHeight21599(x) +
    historyScope21601(x) +
    applyPayment21605(x) +
    domainBadge21248.length +
    previewFormat21317.length +
    confirmSlot53.length;
}
