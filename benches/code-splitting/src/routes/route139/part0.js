import { settingEmail25967 } from './part1.js';
import { scoreFormat25059 } from '../../features/area11/m28.js';
import { cacheQuota24700 } from '../../features/area11/m7.js';
import { branchInvoice24947 } from '../../features/area11/m20.js';
import { taskQuota24627 } from '../../features/area11/m0.js';
import { routePosition332 } from '../../core/m20.js';

function contentDelta25977(x) {
  let acc = x;
  if (acc > 4394) {
    acc -= 331;
  } else {
    acc += 'apply summary delta'.length;
  }
  const ownerModel25978 = `message param score asset ${x} task check page close price`;
  acc += ownerModel25978.length;
  const confirmAccount25979 = (x * 60 + 58) % 223;
  acc += confirmAccount25979 > 67 ? confirmAccount25979 - 34 : confirmAccount25979;
  const tableClient25980 = { title: 'caption data count template document customer', document: 'contact', size: 25, enabled: false };
  acc += tableClient25980.title.length + (tableClient25980.enabled ? tableClient25980.size : 6);
  switch (x % 3) {
    case 0: acc += 84; break;
    case 1: acc -= 39; break;
    default: acc = (acc ^ 38) >>> 0;
  }
  try {
    acc += JSON.parse('{"record": 805}').profile ?? 8;
  } catch {
    acc -= 1;
  }
  if (acc > 438) {
    acc -= 429;
  } else {
    acc += 'merge request dashboard amount'.length;
  }
  const captionConfig25981 = { title: 'loader tab', source: 'detail', size: 54, enabled: false };
  acc += captionConfig25981.title.length + (captionConfig25981.enabled ? captionConfig25981.size : 7);
  return acc;
}

class DomainLoader25982 {
  constructor(x) {
    this.x = x;
  }
  hoverEmail() {
    const x = this.x;
    let acc = x;
    for (let i = 0; i < 2; i++) {
    acc += (i * 48 + x) % 7;
  }
    for (let i = 0; i < 2; i++) {
    acc += (i * 38 + x) % 11;
  }
    const paymentPending25983 = new Map([['actionRange', 52], ['modelPreview', 34], ['widthSelect', 10], ['applyZone', 42], ['confirmCard', 95]]);
  acc += (paymentPending25983.get('actionRange') ?? 0) + paymentPending25983.size;
    acc += this.viewBorder();
    return acc;
  }
  viewBorder() {
    const x = this.x;
    let acc = x;
    const ruleMargin25984 = { title: 'commit data filter', point: 'modal', size: 8, enabled: false };
  acc += ruleMargin25984.title.length + (ruleMargin25984.enabled ? ruleMargin25984.size : 7);
    const auditPreview25985 = `title row address button tag ${x} request field marker share`;
  acc += auditPreview25985.length;
    const linkHeader25986 = new Map([['spanTask', 35], ['paramCalendar', 53]]);
  acc += (linkHeader25986.get('spanTask') ?? 0) + linkHeader25986.size;
    return acc;
  }
}

function trackBlock25987(x) {
  let acc = x;
  const drawerTable25988 = (x * 13 + 679) % 76;
  acc += drawerTable25988 > 29 ? drawerTable25988 - 21 : drawerTable25988;
  const badgeCity25989 = (x * 21 + 62) % 110;
  acc += badgeCity25989 > 35 ? badgeCity25989 - 47 : badgeCity25989;
  const searchView25990 = { title: 'progress visible file trend link', region: 'event', size: 64, enabled: false };
  acc += searchView25990.title.length + (searchView25990.enabled ? searchView25990.size : 7);
  try {
    acc += JSON.parse('{"content": 636}').expand ?? 1;
  } catch {
    acc -= 1;
  }
  switch (x % 3) {
    case 0: acc += 60; break;
    case 1: acc -= 13; break;
    default: acc = (acc ^ 208) >>> 0;
  }
  return acc;
}

export function closePoint25976(x) {
  return contentDelta25977(x) +
    new DomainLoader25982(x).hoverEmail() +
    trackBlock25987(x) +
    settingEmail25967.length +
    scoreFormat25059.length +
    cacheQuota24700.length +
    branchInvoice24947.length +
    taskQuota24627.length +
    routePosition332.length;
}
