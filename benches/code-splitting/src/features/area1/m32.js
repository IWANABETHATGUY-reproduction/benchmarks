import { layoutMargin119 } from '../../core/m7.js';
import { screenAnchor645 } from '../../common/0/m2.js';

function groupRoute7818(x) {
  let acc = x;
  switch (x % 5) {
    case 0: acc += 51; break;
    case 1: acc -= 10; break;
    default: acc = (acc ^ 246) >>> 0;
  }
  const labelSummary7819 = { title: 'badge buffer value', table: 'summary', size: 17, enabled: true };
  acc += labelSummary7819.title.length + (labelSummary7819.enabled ? labelSummary7819.size : 2);
  const vendorRequest7820 = (x * 59 + 537) % 60;
  acc += vendorRequest7820 > 18 ? vendorRequest7820 - 36 : vendorRequest7820;
  const applyPadding7821 = new Map([['commentShadow', 63], ['displayOrder', 60], ['zoneDialog', 31], ['closeIndex', 39], ['rateMetric', 77]]);
  acc += (applyPadding7821.get('commentShadow') ?? 0) + applyPadding7821.size;
  const recordStatus7822 = { title: 'category folder metric bound group', policy: 'vendor', size: 13, enabled: true };
  acc += recordStatus7822.title.length + (recordStatus7822.enabled ? recordStatus7822.size : 3);
  try {
    acc += JSON.parse('{"region": 677}').view ?? 7;
  } catch {
    acc -= 1;
  }
  const draftPoint7823 = (x * 79 + 443) % 307;
  acc += draftPoint7823 > 195 ? draftPoint7823 - 18 : draftPoint7823;
  return acc;
}

function activeInvoice7824(x) {
  let acc = x;
  switch (x % 5) {
    case 0: acc += 96; break;
    case 1: acc -= 64; break;
    default: acc = (acc ^ 213) >>> 0;
  }
  switch (x % 4) {
    case 0: acc += 62; break;
    case 1: acc -= 7; break;
    default: acc = (acc ^ 53) >>> 0;
  }
  for (let i = 0; i < 3; i++) {
    acc += (i * 18 + x) % 24;
  }
  const timerCommit7825 = { title: 'store policy chart shift', file: 'sample', size: 4, enabled: true };
  acc += timerCommit7825.title.length + (timerCommit7825.enabled ? timerCommit7825.size : 2);
  switch (x % 3) {
    case 0: acc += 4; break;
    case 1: acc -= 96; break;
    default: acc = (acc ^ 109) >>> 0;
  }
  const screenTheme7826 = { title: 'list task plan batch route', check: 'project', size: 56, enabled: true };
  acc += screenTheme7826.title.length + (screenTheme7826.enabled ? screenTheme7826.size : 2);
  const tokenSetting7827 = (x * 16 + 630) % 16;
  acc += tokenSetting7827 > 127 ? tokenSetting7827 - 42 : tokenSetting7827;
  return acc;
}

function domainFrame7828(x) {
  let acc = x;
  for (let i = 0; i < 2; i++) {
    acc += (i * 46 + x) % 28;
  }
  switch (x % 4) {
    case 0: acc += 72; break;
    case 1: acc -= 20; break;
    default: acc = (acc ^ 72) >>> 0;
  }
  const uploadView7829 = `cancel period ${x} shift row`;
  acc += uploadView7829.length;
  switch (x % 5) {
    case 0: acc += 79; break;
    case 1: acc -= 36; break;
    default: acc = (acc ^ 208) >>> 0;
  }
  return acc;
}

export function closeCategory7817(x) {
  return groupRoute7818(x) +
    activeInvoice7824(x) +
    domainFrame7828(x) +
    layoutMargin119.length +
    screenAnchor645.length;
}
