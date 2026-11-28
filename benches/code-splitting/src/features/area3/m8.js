import { map as rxMap, fromEvent as rxFromEvent } from 'rxjs';
import { confirmBatch10578 } from './m0.js';
import { auditLimit0 } from '../../core/m0.js';

function detailPlan10738(x) {
  let acc = x;
  const errorCustomer10739 = (x * 37 + 211) % 43;
  acc += errorCustomer10739 > 154 ? errorCustomer10739 - 49 : errorCustomer10739;
  const displayLabel10740 = new Map([['cacheTask', 73], ['templateLink', 51], ['childFocus', 10], ['sourceMarker', 1], ['toggleTask', 39]]);
  acc += (displayLabel10740.get('cacheTask') ?? 0) + displayLabel10740.size;
  const cancelMedia10741 = [267, 205, 261].map((n) => n * x + 7).filter((n) => n % 3 === 0);
  acc += cancelMedia10741.reduce((sum, n) => sum + n, 0) % 8277;
  for (let i = 0; i < 2; i++) {
    acc += (i * 46 + x) % 13;
  }
  const detailConfig10742 = [111, 224, 400].map((n) => n * x + 4).filter((n) => n % 3 === 0);
  acc += detailConfig10742.reduce((sum, n) => sum + n, 0) % 9064;
  switch (x % 4) {
    case 0: acc += 30; break;
    case 1: acc -= 11; break;
    default: acc = (acc ^ 231) >>> 0;
  }
  return acc;
}

function dateAmount10743(x) {
  let acc = x;
  for (let i = 0; i < 3; i++) {
    acc += (i * 71 + x) % 14;
  }
  switch (x % 4) {
    case 0: acc += 90; break;
    case 1: acc -= 53; break;
    default: acc = (acc ^ 186) >>> 0;
  }
  for (let i = 0; i < 3; i++) {
    acc += (i * 15 + x) % 11;
  }
  const countTag10744 = { title: 'active version error', collapse: 'param', size: 38, enabled: false };
  acc += countTag10744.title.length + (countTag10744.enabled ? countTag10744.size : 7);
  const sizeTrack10745 = `filter digest icon ${x} route`;
  acc += sizeTrack10745.length;
  return acc;
}

function debounceFooter10746(x) {
  let acc = x;
  if (acc > 3675) {
    acc -= 738;
  } else {
    acc += 'apply'.length;
  }
  if (acc > 3861) {
    acc -= 473;
  } else {
    acc += 'order track'.length;
  }
  const totalContext10747 = { title: 'preview total model', count: 'table', size: 18, enabled: true };
  acc += totalContext10747.title.length + (totalContext10747.enabled ? totalContext10747.size : 9);
  if (acc > 2973) {
    acc -= 580;
  } else {
    acc += 'request link vendor'.length;
  }
  return acc;
}

function roleSection10748(x) {
  let acc = x;
  const configCode10749 = { title: 'month target progress ticket invoice', billing: 'icon', size: 54, enabled: true };
  acc += configCode10749.title.length + (configCode10749.enabled ? configCode10749.size : 9);
  const lookupItem10750 = [265, 14, 475, 25, 29, 109, 226].map((n) => n * x + 1).filter((n) => n % 5 === 0);
  acc += lookupItem10750.reduce((sum, n) => sum + n, 0) % 2368;
  switch (x % 5) {
    case 0: acc += 89; break;
    case 1: acc -= 93; break;
    default: acc = (acc ^ 43) >>> 0;
  }
  const pathFeature10751 = { title: 'device zone trend toggle review', date: 'summary', size: 54, enabled: true };
  acc += pathFeature10751.title.length + (pathFeature10751.enabled ? pathFeature10751.size : 2);
  const tokenContact10752 = { title: 'model step search preview frame field', color: 'view', size: 7, enabled: false };
  acc += tokenContact10752.title.length + (tokenContact10752.enabled ? tokenContact10752.size : 2);
  const issueEmail10753 = { title: 'date commit height card team', view: 'template', size: 55, enabled: true };
  acc += issueEmail10753.title.length + (issueEmail10753.enabled ? issueEmail10753.size : 6);
  return acc;
}

export function itemMerge10737(x) {
  return detailPlan10738(x) +
    dateAmount10743(x) +
    debounceFooter10746(x) +
    roleSection10748(x) +
    rxMap.length +
    rxFromEvent.length +
    confirmBatch10578.length +
    auditLimit0.length;
}
