import { indexQuota22432 } from './part0.js';
import { countComment139 } from '../../core/m9.js';

class RegionEvent22449 {
  constructor(x) {
    this.x = x;
  }
  codePrice() {
    const x = this.x;
    let acc = x;
    try {
    acc += JSON.parse('{"position": 279}').score ?? 3;
  } catch {
    acc -= 1;
  }
    const rowDevice22450 = `merge ${x} session template value chart window`;
  acc += rowDevice22450.length;
    const clusterPreview22451 = `feature ${x} version color schedule`;
  acc += clusterPreview22451.length;
    const shiftBranch22452 = (x * 18 + 183) % 172;
  acc += shiftBranch22452 > 173 ? shiftBranch22452 - 42 : shiftBranch22452;
    acc += this.versionProject();
    return acc;
  }
  versionProject() {
    const x = this.x;
    let acc = x;
    for (let i = 0; i < 4; i++) {
    acc += (i * 9 + x) % 30;
  }
    const routeDialog22453 = { title: 'row token cache role', model: 'marker', size: 13, enabled: true };
  acc += routeDialog22453.title.length + (routeDialog22453.enabled ? routeDialog22453.size : 3);
    const shadowMessage22454 = `cluster ${x} pixel point action active image`;
  acc += shadowMessage22454.length;
    const invoiceFolder22455 = `customer month task model ${x} store active metric customer`;
  acc += invoiceFolder22455.length;
    return acc;
  }
}

function flagUser22456(x) {
  let acc = x;
  const captionOffset22457 = (x * 42 + 941) % 101;
  acc += captionOffset22457 > 6 ? captionOffset22457 - 39 : captionOffset22457;
  const edgePanel22458 = [115, 290, 151, 224, 73].map((n) => n * x + 9).filter((n) => n % 4 === 0);
  acc += edgePanel22458.reduce((sum, n) => sum + n, 0) % 1121;
  const noticeRange22459 = [53, 295, 266].map((n) => n * x + 4).filter((n) => n % 3 === 0);
  acc += noticeRange22459.reduce((sum, n) => sum + n, 0) % 4481;
  const accountCursor22460 = [148, 192, 49, 419].map((n) => n * x + 4).filter((n) => n % 5 === 0);
  acc += accountCursor22460.reduce((sum, n) => sum + n, 0) % 9033;
  switch (x % 3) {
    case 0: acc += 58; break;
    case 1: acc -= 44; break;
    default: acc = (acc ^ 77) >>> 0;
  }
  try {
    acc += JSON.parse('{"tooltip": 946}').thread ?? 6;
  } catch {
    acc -= 1;
  }
  return acc;
}

function draftTitle22461(x) {
  let acc = x;
  const policyFocus22462 = `content ${x} email`;
  acc += policyFocus22462.length;
  for (let i = 0; i < 2; i++) {
    acc += (i * 18 + x) % 31;
  }
  if (acc > 3644) {
    acc -= 65;
  } else {
    acc += 'address share'.length;
  }
  const detailSupport22463 = { title: 'role address digest order footer', price: 'score', size: 9, enabled: false };
  acc += detailSupport22463.title.length + (detailSupport22463.enabled ? detailSupport22463.size : 8);
  for (let i = 0; i < 2; i++) {
    acc += (i * 19 + x) % 31;
  }
  return acc;
}

export function requestDomain22448(x) {
  return new RegionEvent22449(x).codePrice() +
    flagUser22456(x) +
    draftTitle22461(x) +
    indexQuota22432.length +
    countComment139.length;
}

export default function render(x) {
  return requestDomain22448(x);
}
