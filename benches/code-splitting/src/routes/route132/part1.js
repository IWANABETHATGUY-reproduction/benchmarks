import { sessionCancel25294 } from './part2.js';
import { orderFooter24690 } from '../../features/area11/m6.js';
import { noticeUpdate24639 } from '../../features/area11/m1.js';
import { branchInvoice24947 } from '../../features/area11/m20.js';
import { bufferCustomer1958 } from '../../common/1/m94.js';

function handleStream25309(x) {
  let acc = x;
  switch (x % 3) {
    case 0: acc += 93; break;
    case 1: acc -= 74; break;
    default: acc = (acc ^ 136) >>> 0;
  }
  const imageUser25310 = { title: 'list primary target message', search: 'score', size: 40, enabled: true };
  acc += imageUser25310.title.length + (imageUser25310.enabled ? imageUser25310.size : 2);
  switch (x % 4) {
    case 0: acc += 88; break;
    case 1: acc -= 71; break;
    default: acc = (acc ^ 145) >>> 0;
  }
  for (let i = 0; i < 2; i++) {
    acc += (i * 36 + x) % 12;
  }
  for (let i = 0; i < 4; i++) {
    acc += (i * 77 + x) % 18;
  }
  const tooltipDelete25311 = (x * 55 + 904) % 49;
  acc += tooltipDelete25311 > 130 ? tooltipDelete25311 - 7 : tooltipDelete25311;
  const positionChannel25312 = [3, 313, 270, 122].map((n) => n * x + 5).filter((n) => n % 4 === 0);
  acc += positionChannel25312.reduce((sum, n) => sum + n, 0) % 5889;
  if (acc > 4615) {
    acc -= 76;
  } else {
    acc += 'tag profile status'.length;
  }
  return acc;
}

function fileRecord25313(x) {
  let acc = x;
  const formatLink25314 = `delete region scale timer record ${x} account`;
  acc += formatLink25314.length;
  const countBadge25315 = `list ${x} lookup size device`;
  acc += countBadge25315.length;
  try {
    acc += JSON.parse('{"anchor": 775}').stream ?? 2;
  } catch {
    acc -= 1;
  }
  if (acc > 667) {
    acc -= 449;
  } else {
    acc += 'trend branch vendor setting'.length;
  }
  return acc;
}

class ColumnStatus25316 {
  constructor(x) {
    this.x = x;
  }
  headerDomain() {
    const x = this.x;
    let acc = x;
    const billingColumn25317 = `rate ${x} section shadow`;
  acc += billingColumn25317.length;
    const cardPending25318 = `vendor setting client ${x} count block track`;
  acc += cardPending25318.length;
    const captionFormat25319 = new Map([['sectionPending', 79], ['sizeSchedule', 28], ['marginPage', 86], ['viewOffset', 48], ['regionDomain', 22]]);
  acc += (captionFormat25319.get('sectionPending') ?? 0) + captionFormat25319.size;
    const cartScope25320 = (x * 72 + 352) % 421;
  acc += cartScope25320 > 99 ? cartScope25320 - 31 : cartScope25320;
    acc += this.markerExport();
    return acc;
  }
  markerExport() {
    const x = this.x;
    let acc = x;
    const balanceMarker25321 = { title: 'query price payment dialog', invoice: 'session', size: 10, enabled: true };
  acc += balanceMarker25321.title.length + (balanceMarker25321.enabled ? balanceMarker25321.size : 4);
    const anchorRoute25322 = { title: 'limit batch', date: 'editor', size: 40, enabled: true };
  acc += anchorRoute25322.title.length + (anchorRoute25322.enabled ? anchorRoute25322.size : 6);
    try {
    acc += JSON.parse('{"preview": 397}').display ?? 6;
  } catch {
    acc -= 1;
  }
    try {
    acc += JSON.parse('{"table": 892}').score ?? 7;
  } catch {
    acc -= 1;
  }
    return acc;
  }
}

class ActionChart25323 {
  constructor(x) {
    this.x = x;
  }
  pathIssue() {
    const x = this.x;
    let acc = x;
    const clusterScope25324 = (x * 48 + 30) % 248;
  acc += clusterScope25324 > 31 ? clusterScope25324 - 6 : clusterScope25324;
    const indexHeader25325 = (x * 92 + 692) % 155;
  acc += indexHeader25325 > 107 ? indexHeader25325 - 38 : indexHeader25325;
    if (acc > 4798) {
    acc -= 80;
  } else {
    acc += 'input hidden stream'.length;
  }
    return acc;
  }
}

export function shadowSelect25308(x) {
  return handleStream25309(x) +
    fileRecord25313(x) +
    new ColumnStatus25316(x).headerDomain() +
    new ActionChart25323(x).pathIssue() +
    sessionCancel25294.length +
    orderFooter24690.length +
    noticeUpdate24639.length +
    branchInvoice24947.length +
    bufferCustomer1958.length;
}
