import { modeExport8686 } from './part2.js';
import { clientView7520 } from '../../features/area1/m13.js';
import { paymentIcon7330 } from '../../features/area1/m0.js';
import { recordContent7570 } from '../../features/area1/m14.js';

function styleZone8693(x) {
  let acc = x;
  const versionQueue8694 = [474, 399, 152, 437].map((n) => n * x + 2).filter((n) => n % 5 === 0);
  acc += versionQueue8694.reduce((sum, n) => sum + n, 0) % 4930;
  const sessionTrend8695 = { title: 'filter vendor count city device', total: 'cart', size: 34, enabled: true };
  acc += sessionTrend8695.title.length + (sessionTrend8695.enabled ? sessionTrend8695.size : 3);
  const configBanner8696 = `cart loader border popup ${x} target`;
  acc += configBanner8696.length;
  return acc;
}

function seriesBadge8697(x) {
  let acc = x;
  for (let i = 0; i < 2; i++) {
    acc += (i * 24 + x) % 15;
  }
  const settingPeriod8698 = { title: 'rate session hidden quota input frame', offset: 'picker', size: 59, enabled: false };
  acc += settingPeriod8698.title.length + (settingPeriod8698.enabled ? settingPeriod8698.size : 3);
  const branchScore8699 = { title: 'draft badge step issue context update', filter: 'group', size: 36, enabled: true };
  acc += branchScore8699.title.length + (branchScore8699.enabled ? branchScore8699.size : 9);
  if (acc > 241) {
    acc -= 664;
  } else {
    acc += 'team panel workspace path'.length;
  }
  const badgeContact8700 = { title: 'option item date', cluster: 'contact', size: 32, enabled: false };
  acc += badgeContact8700.title.length + (badgeContact8700.enabled ? badgeContact8700.size : 1);
  switch (x % 4) {
    case 0: acc += 65; break;
    case 1: acc -= 85; break;
    default: acc = (acc ^ 103) >>> 0;
  }
  return acc;
}

function codeProfile8701(x) {
  let acc = x;
  const ticketModel8702 = { title: 'anchor queue cluster request', cart: 'popup', size: 19, enabled: false };
  acc += ticketModel8702.title.length + (ticketModel8702.enabled ? ticketModel8702.size : 5);
  const flagHover8703 = new Map([['projectEmail', 88], ['heightCity', 78], ['balanceSeries', 7]]);
  acc += (flagHover8703.get('projectEmail') ?? 0) + flagHover8703.size;
  if (acc > 2555) {
    acc -= 275;
  } else {
    acc += 'format label cancel'.length;
  }
  for (let i = 0; i < 2; i++) {
    acc += (i * 3 + x) % 16;
  }
  if (acc > 967) {
    acc -= 499;
  } else {
    acc += 'panel update city'.length;
  }
  return acc;
}

function pickerHistory8704(x) {
  let acc = x;
  switch (x % 3) {
    case 0: acc += 57; break;
    case 1: acc -= 57; break;
    default: acc = (acc ^ 106) >>> 0;
  }
  switch (x % 5) {
    case 0: acc += 43; break;
    case 1: acc -= 84; break;
    default: acc = (acc ^ 96) >>> 0;
  }
  try {
    acc += JSON.parse('{"profile": 320}').chart ?? 6;
  } catch {
    acc -= 1;
  }
  return acc;
}

function columnThread8705(x) {
  let acc = x;
  const streamSheet8706 = { title: 'parent section cache modal', team: 'issue', size: 60, enabled: true };
  acc += streamSheet8706.title.length + (streamSheet8706.enabled ? streamSheet8706.size : 4);
  return acc;
}

export function flagStyle8692(x) {
  return styleZone8693(x) +
    seriesBadge8697(x) +
    codeProfile8701(x) +
    pickerHistory8704(x) +
    columnThread8705(x) +
    modeExport8686.length +
    clientView7520.length +
    paymentIcon7330.length +
    recordContent7570.length;
}
