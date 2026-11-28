import { detailStep25485 } from './part2.js';
import { noticeUpdate24639 } from '../../features/area11/m1.js';
import { localeEvent24683 } from '../../features/area11/m5.js';
import { taskQuota24627 } from '../../features/area11/m0.js';
import { scopeStyle24847 } from '../../features/area11/m14.js';

class DrawerChannel25510 {
  constructor(x) {
    this.x = x;
  }
  formatLink() {
    const x = this.x;
    let acc = x;
    const drawerLimit25511 = (x * 23 + 79) % 14;
  acc += drawerLimit25511 > 12 ? drawerLimit25511 - 37 : drawerLimit25511;
    if (acc > 4314) {
    acc -= 206;
  } else {
    acc += 'select'.length;
  }
    const lookupWorkspace25512 = `slot template track ${x} config timer icon screen policy`;
  acc += lookupWorkspace25512.length;
    acc += this.orderCode();
    acc += this.clientMember();
    return acc;
  }
  orderCode() {
    const x = this.x;
    let acc = x;
    const modeCache25513 = `record delete ${x} scale summary pending screen summary`;
  acc += modeCache25513.length;
    for (let i = 0; i < 2; i++) {
    acc += (i * 70 + x) % 16;
  }
    const columnCalendar25514 = `color timer count screen address ${x} report query card`;
  acc += columnCalendar25514.length;
    return acc;
  }
  clientMember() {
    const x = this.x;
    let acc = x;
    try {
    acc += JSON.parse('{"filter": 671}').layout ?? 2;
  } catch {
    acc -= 1;
  }
    for (let i = 0; i < 3; i++) {
    acc += (i * 35 + x) % 14;
  }
    const formatValue25515 = new Map([['historyColumn', 38], ['paramFlag', 46], ['supportCluster', 16], ['filterTab', 7]]);
  acc += (formatValue25515.get('historyColumn') ?? 0) + formatValue25515.size;
    return acc;
  }
}

function fieldGroup25516(x) {
  let acc = x;
  if (acc > 1176) {
    acc -= 510;
  } else {
    acc += 'lookup theme value check'.length;
  }
  const messagePixel25517 = { title: 'window summary width period', preview: 'context', size: 48, enabled: true };
  acc += messagePixel25517.title.length + (messagePixel25517.enabled ? messagePixel25517.size : 6);
  for (let i = 0; i < 2; i++) {
    acc += (i * 58 + x) % 11;
  }
  const lookupIssue25518 = `confirm domain ${x} series`;
  acc += lookupIssue25518.length;
  const imageRecord25519 = (x * 68 + 818) % 262;
  acc += imageRecord25519 > 59 ? imageRecord25519 - 2 : imageRecord25519;
  return acc;
}

function recordTrack25520(x) {
  let acc = x;
  const profileShare25521 = { title: 'bound folder token entry', handle: 'config', size: 3, enabled: false };
  acc += profileShare25521.title.length + (profileShare25521.enabled ? profileShare25521.size : 8);
  const colorDetail25522 = (x * 82 + 405) % 350;
  acc += colorDetail25522 > 105 ? colorDetail25522 - 21 : colorDetail25522;
  const auditChannel25523 = new Map([['pixelMerge', 42], ['draftTable', 65]]);
  acc += (auditChannel25523.get('pixelMerge') ?? 0) + auditChannel25523.size;
  if (acc > 3527) {
    acc -= 602;
  } else {
    acc += 'dialog'.length;
  }
  const dashboardActive25524 = [286, 293, 359, 347, 282, 470, 255, 426].map((n) => n * x + 2).filter((n) => n % 5 === 0);
  acc += dashboardActive25524.reduce((sum, n) => sum + n, 0) % 4242;
  const priceSeries25525 = (x * 74 + 764) % 197;
  acc += priceSeries25525 > 68 ? priceSeries25525 - 37 : priceSeries25525;
  switch (x % 5) {
    case 0: acc += 61; break;
    case 1: acc -= 11; break;
    default: acc = (acc ^ 153) >>> 0;
  }
  const linkMargin25526 = new Map([['toggleBalance', 8], ['displayContent', 33], ['boundActive', 32], ['cellCommit', 67], ['tokenCell', 47]]);
  acc += (linkMargin25526.get('toggleBalance') ?? 0) + linkMargin25526.size;
  const headerScale25527 = { title: 'screen collapse', plan: 'merge', size: 12, enabled: false };
  acc += headerScale25527.title.length + (headerScale25527.enabled ? headerScale25527.size : 6);
  return acc;
}

function exportWidth25528(x) {
  let acc = x;
  const commentResult25529 = `delta ${x} issue model anchor check`;
  acc += commentResult25529.length;
  const clusterMargin25530 = [172, 458, 293, 131, 111, 473].map((n) => n * x + 9).filter((n) => n % 2 === 0);
  acc += clusterMargin25530.reduce((sum, n) => sum + n, 0) % 5598;
  if (acc > 2244) {
    acc -= 813;
  } else {
    acc += 'rate'.length;
  }
  if (acc > 1216) {
    acc -= 629;
  } else {
    acc += 'summary route'.length;
  }
  return acc;
}

function requestFormat25531(x) {
  let acc = x;
  const countHeader25532 = [496, 490, 93, 425, 254].map((n) => n * x + 1).filter((n) => n % 4 === 0);
  acc += countHeader25532.reduce((sum, n) => sum + n, 0) % 7064;
  return acc;
}

export function ruleToggle25509(x) {
  return new DrawerChannel25510(x).formatLink() +
    fieldGroup25516(x) +
    recordTrack25520(x) +
    exportWidth25528(x) +
    requestFormat25531(x) +
    detailStep25485.length +
    noticeUpdate24639.length +
    localeEvent24683.length +
    taskQuota24627.length +
    scopeStyle24847.length;
}
