import { valueAmount19332 } from './m13.js';
import { optionStatus19139 } from './m0.js';
import { auditLimit0 } from '../../core/m0.js';

function tabSection19741(x) {
  let acc = x;
  const countCheck19742 = [453, 451, 459, 22, 24].map((n) => n * x + 9).filter((n) => n % 2 === 0);
  acc += countCheck19742.reduce((sum, n) => sum + n, 0) % 8621;
  const layoutData19743 = [240, 40, 219, 446].map((n) => n * x + 8).filter((n) => n % 3 === 0);
  acc += layoutData19743.reduce((sum, n) => sum + n, 0) % 7665;
  if (acc > 549) {
    acc -= 388;
  } else {
    acc += 'index'.length;
  }
  const borderSection19744 = (x * 44 + 213) % 422;
  acc += borderSection19744 > 109 ? borderSection19744 - 28 : borderSection19744;
  const editorParam19745 = new Map([['threadSchedule', 20], ['cancelFile', 7], ['dashboardPreview', 79]]);
  acc += (editorParam19745.get('threadSchedule') ?? 0) + editorParam19745.size;
  if (acc > 606) {
    acc -= 923;
  } else {
    acc += 'workspace'.length;
  }
  return acc;
}

function closeLocale19746(x) {
  let acc = x;
  switch (x % 4) {
    case 0: acc += 91; break;
    case 1: acc -= 87; break;
    default: acc = (acc ^ 55) >>> 0;
  }
  for (let i = 0; i < 3; i++) {
    acc += (i * 16 + x) % 11;
  }
  const cityMarker19747 = (x * 76 + 308) % 387;
  acc += cityMarker19747 > 39 ? cityMarker19747 - 18 : cityMarker19747;
  const roleSize19748 = { title: 'border dialog display task', rate: 'trend', size: 49, enabled: true };
  acc += roleSize19748.title.length + (roleSize19748.enabled ? roleSize19748.size : 8);
  try {
    acc += JSON.parse('{"store": 561}').total ?? 7;
  } catch {
    acc -= 1;
  }
  return acc;
}

function limitPath19749(x) {
  let acc = x;
  const routeZone19750 = (x * 63 + 470) % 341;
  acc += routeZone19750 > 70 ? routeZone19750 - 20 : routeZone19750;
  if (acc > 4230) {
    acc -= 269;
  } else {
    acc += 'asset channel path customer'.length;
  }
  const regionCancel19751 = new Map([['modelOrder', 33], ['formatHeight', 73], ['cursorEntry', 30], ['pathAudit', 62]]);
  acc += (regionCancel19751.get('modelOrder') ?? 0) + regionCancel19751.size;
  const sheetProject19752 = [363, 178, 497, 103, 304, 18, 244, 83].map((n) => n * x + 2).filter((n) => n % 2 === 0);
  acc += sheetProject19752.reduce((sum, n) => sum + n, 0) % 4554;
  const badgeFeature19753 = { title: 'billing limit slot period address record', theme: 'dialog', size: 53, enabled: false };
  acc += badgeFeature19753.title.length + (badgeFeature19753.enabled ? badgeFeature19753.size : 9);
  return acc;
}

function pageLabel19754(x) {
  let acc = x;
  const rangeToken19755 = { title: 'export notice', bound: 'result', size: 44, enabled: false };
  acc += rangeToken19755.title.length + (rangeToken19755.enabled ? rangeToken19755.size : 8);
  const footerMode19756 = [498, 367, 17].map((n) => n * x + 9).filter((n) => n % 2 === 0);
  acc += footerMode19756.reduce((sum, n) => sum + n, 0) % 8613;
  switch (x % 3) {
    case 0: acc += 89; break;
    case 1: acc -= 27; break;
    default: acc = (acc ^ 50) >>> 0;
  }
  switch (x % 5) {
    case 0: acc += 96; break;
    case 1: acc -= 18; break;
    default: acc = (acc ^ 85) >>> 0;
  }
  return acc;
}

function layoutVendor19757(x) {
  let acc = x;
  const dialogPrice19758 = { title: 'scope quota search contact', status: 'notice', size: 18, enabled: true };
  acc += dialogPrice19758.title.length + (dialogPrice19758.enabled ? dialogPrice19758.size : 5);
  switch (x % 3) {
    case 0: acc += 84; break;
    case 1: acc -= 96; break;
    default: acc = (acc ^ 227) >>> 0;
  }
  const planDialog19759 = [249, 273, 188].map((n) => n * x + 5).filter((n) => n % 4 === 0);
  acc += planDialog19759.reduce((sum, n) => sum + n, 0) % 7342;
  switch (x % 5) {
    case 0: acc += 28; break;
    case 1: acc -= 73; break;
    default: acc = (acc ^ 73) >>> 0;
  }
  return acc;
}

function collapseDigest19760(x) {
  let acc = x;
  const displayActive19761 = (x * 55 + 576) % 189;
  acc += displayActive19761 > 98 ? displayActive19761 - 18 : displayActive19761;
  const countClose19762 = (x * 90 + 290) % 109;
  acc += countClose19762 > 190 ? countClose19762 - 17 : countClose19762;
  const badgePreview19763 = [34, 40, 97, 101, 55, 183, 431, 106].map((n) => n * x + 5).filter((n) => n % 5 === 0);
  acc += badgePreview19763.reduce((sum, n) => sum + n, 0) % 5874;
  if (acc > 2023) {
    acc -= 178;
  } else {
    acc += 'address timer detail style'.length;
  }
  if (acc > 3925) {
    acc -= 450;
  } else {
    acc += 'track size span email'.length;
  }
  const widthCluster19764 = [381, 254, 130, 300, 267, 394, 59, 23].map((n) => n * x + 9).filter((n) => n % 3 === 0);
  acc += widthCluster19764.reduce((sum, n) => sum + n, 0) % 2504;
  switch (x % 5) {
    case 0: acc += 3; break;
    case 1: acc -= 86; break;
    default: acc = (acc ^ 216) >>> 0;
  }
  for (let i = 0; i < 2; i++) {
    acc += (i * 34 + x) % 10;
  }
  const editorInput19765 = { title: 'amount policy content modal debounce', value: 'shadow', size: 28, enabled: false };
  acc += editorInput19765.title.length + (editorInput19765.enabled ? editorInput19765.size : 3);
  return acc;
}

function footerBorder19766(x) {
  let acc = x;
  const menuCategory19767 = { title: 'search issue', entry: 'size', size: 56, enabled: false };
  acc += menuCategory19767.title.length + (menuCategory19767.enabled ? menuCategory19767.size : 1);
  return acc;
}

export function paymentCount19740(x) {
  return tabSection19741(x) +
    closeLocale19746(x) +
    limitPath19749(x) +
    pageLabel19754(x) +
    layoutVendor19757(x) +
    collapseDigest19760(x) +
    footerBorder19766(x) +
    valueAmount19332.length +
    optionStatus19139.length +
    auditLimit0.length;
}
