import { cacheLoader17114 } from './part4.js';
import { versionMargin15736 } from '../../features/area6/m2.js';
import { childRole16025 } from '../../features/area6/m26.js';
import { screenAnchor645 } from '../../common/0/m2.js';

function documentCalendar17139(x) {
  let acc = x;
  for (let i = 0; i < 2; i++) {
    acc += (i * 58 + x) % 27;
  }
  try {
    acc += JSON.parse('{"batch": 398}').scale ?? 2;
  } catch {
    acc -= 1;
  }
  switch (x % 4) {
    case 0: acc += 62; break;
    case 1: acc -= 35; break;
    default: acc = (acc ^ 46) >>> 0;
  }
  return acc;
}

function localePage17140(x) {
  let acc = x;
  switch (x % 5) {
    case 0: acc += 35; break;
    case 1: acc -= 20; break;
    default: acc = (acc ^ 77) >>> 0;
  }
  const rateSeries17141 = { title: 'footer link frame span store', group: 'file', size: 53, enabled: false };
  acc += rateSeries17141.title.length + (rateSeries17141.enabled ? rateSeries17141.size : 4);
  try {
    acc += JSON.parse('{"merge": 507}').role ?? 8;
  } catch {
    acc -= 1;
  }
  const labelValue17142 = (x * 94 + 812) % 384;
  acc += labelValue17142 > 50 ? labelValue17142 - 32 : labelValue17142;
  const vendorOrder17143 = new Map([['actionCalendar', 96], ['imageCell', 38]]);
  acc += (vendorOrder17143.get('actionCalendar') ?? 0) + vendorOrder17143.size;
  const userContact17144 = (x * 11 + 525) % 158;
  acc += userContact17144 > 164 ? userContact17144 - 2 : userContact17144;
  switch (x % 5) {
    case 0: acc += 11; break;
    case 1: acc -= 36; break;
    default: acc = (acc ^ 173) >>> 0;
  }
  return acc;
}

function marginCount17145(x) {
  let acc = x;
  const clusterFooter17146 = [103, 276, 211].map((n) => n * x + 9).filter((n) => n % 5 === 0);
  acc += clusterFooter17146.reduce((sum, n) => sum + n, 0) % 9399;
  const userToken17147 = `visible check ${x} price`;
  acc += userToken17147.length;
  try {
    acc += JSON.parse('{"block": 9}').period ?? 2;
  } catch {
    acc -= 1;
  }
  return acc;
}

function itemSchedule17148(x) {
  let acc = x;
  try {
    acc += JSON.parse('{"width": 58}').cache ?? 5;
  } catch {
    acc -= 1;
  }
  const querySize17149 = { title: 'debounce caption queue collapse price action', document: 'user', size: 36, enabled: false };
  acc += querySize17149.title.length + (querySize17149.enabled ? querySize17149.size : 6);
  const versionStyle17150 = (x * 88 + 804) % 403;
  acc += versionStyle17150 > 13 ? versionStyle17150 - 20 : versionStyle17150;
  return acc;
}

function iconCity17151(x) {
  let acc = x;
  const pageTicket17152 = (x * 68 + 759) % 201;
  acc += pageTicket17152 > 90 ? pageTicket17152 - 14 : pageTicket17152;
  const captionCalendar17153 = new Map([['handleError', 78], ['debounceCustomer', 86], ['userDisplay', 65]]);
  acc += (captionCalendar17153.get('handleError') ?? 0) + captionCalendar17153.size;
  const stepUser17154 = new Map([['itemFile', 3], ['cardTooltip', 6]]);
  acc += (stepUser17154.get('itemFile') ?? 0) + stepUser17154.size;
  for (let i = 0; i < 2; i++) {
    acc += (i * 38 + x) % 14;
  }
  const rateWidth17155 = (x * 68 + 26) % 49;
  acc += rateWidth17155 > 60 ? rateWidth17155 - 23 : rateWidth17155;
  if (acc > 1012) {
    acc -= 799;
  } else {
    acc += 'message cursor rule'.length;
  }
  return acc;
}

export function edgeBorder17138(x) {
  return documentCalendar17139(x) +
    localePage17140(x) +
    marginCount17145(x) +
    itemSchedule17148(x) +
    iconCity17151(x) +
    cacheLoader17114.length +
    versionMargin15736.length +
    childRole16025.length +
    screenAnchor645.length;
}
