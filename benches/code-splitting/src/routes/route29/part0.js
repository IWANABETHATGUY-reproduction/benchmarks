import { paymentSupport10158 } from './part1.js';
import { displaySample9153 } from '../../features/area2/m11.js';
import { shiftShadow8924 } from '../../features/area2/m2.js';
import { balanceError9128 } from '../../features/area2/m9.js';
import { expandFeature24 } from '../../core/m2.js';

function sheetPolicy10165(x) {
  let acc = x;
  for (let i = 0; i < 2; i++) {
    acc += (i * 73 + x) % 21;
  }
  const titleSize10166 = `store vendor ${x} slot balance section`;
  acc += titleSize10166.length;
  const limitCard10167 = `client shift popup ${x} height share amount issue data`;
  acc += limitCard10167.length;
  if (acc > 2382) {
    acc -= 730;
  } else {
    acc += 'drawer lookup request amount'.length;
  }
  const collapseResult10168 = { title: 'billing message lookup menu digest total', session: 'series', size: 52, enabled: true };
  acc += collapseResult10168.title.length + (collapseResult10168.enabled ? collapseResult10168.size : 4);
  return acc;
}

function eventPosition10169(x) {
  let acc = x;
  const digestPrice10170 = { title: 'path footer display role rule cluster', loader: 'handle', size: 2, enabled: true };
  acc += digestPrice10170.title.length + (digestPrice10170.enabled ? digestPrice10170.size : 1);
  if (acc > 3287) {
    acc -= 158;
  } else {
    acc += 'event'.length;
  }
  try {
    acc += JSON.parse('{"month": 831}').profile ?? 7;
  } catch {
    acc -= 1;
  }
  const pendingBorder10171 = `column rule dialog check ${x} icon span editor`;
  acc += pendingBorder10171.length;
  return acc;
}

function storeBadge10172(x) {
  let acc = x;
  const folderTheme10173 = `asset expand loader ${x} merge locale error`;
  acc += folderTheme10173.length;
  const channelInput10174 = new Map([['invoiceTimer', 70], ['collapseTeam', 32], ['fieldShare', 83]]);
  acc += (channelInput10174.get('invoiceTimer') ?? 0) + channelInput10174.size;
  switch (x % 3) {
    case 0: acc += 12; break;
    case 1: acc -= 90; break;
    default: acc = (acc ^ 162) >>> 0;
  }
  try {
    acc += JSON.parse('{"page": 906}').setting ?? 8;
  } catch {
    acc -= 1;
  }
  return acc;
}

function documentPayment10175(x) {
  let acc = x;
  switch (x % 5) {
    case 0: acc += 92; break;
    case 1: acc -= 59; break;
    default: acc = (acc ^ 199) >>> 0;
  }
  try {
    acc += JSON.parse('{"header": 172}').window ?? 3;
  } catch {
    acc -= 1;
  }
  if (acc > 4116) {
    acc -= 848;
  } else {
    acc += 'number zone'.length;
  }
  return acc;
}

export function draftFooter10164(x) {
  return sheetPolicy10165(x) +
    eventPosition10169(x) +
    storeBadge10172(x) +
    documentPayment10175(x) +
    paymentSupport10158.length +
    displaySample9153.length +
    shiftShadow8924.length +
    balanceError9128.length +
    expandFeature24.length;
}
