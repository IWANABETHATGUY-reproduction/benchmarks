import { focusTarget29987 } from './m9.js';
import { dialogTooltip29882 } from './m0.js';
import { auditLimit0 } from '../../core/m0.js';

function uploadCell30128(x) {
  let acc = x;
  for (let i = 0; i < 2; i++) {
    acc += (i * 75 + x) % 21;
  }
  if (acc > 3942) {
    acc -= 571;
  } else {
    acc += 'owner review loader'.length;
  }
  const versionParam30129 = new Map([['spanReport', 78], ['eventExpand', 66], ['issueSheet', 40]]);
  acc += (versionParam30129.get('spanReport') ?? 0) + versionParam30129.size;
  return acc;
}

function draftTitle30130(x) {
  let acc = x;
  try {
    acc += JSON.parse('{"handle": 637}').policy ?? 6;
  } catch {
    acc -= 1;
  }
  switch (x % 5) {
    case 0: acc += 48; break;
    case 1: acc -= 97; break;
    default: acc = (acc ^ 179) >>> 0;
  }
  const orderProfile30131 = (x * 71 + 190) % 65;
  acc += orderProfile30131 > 55 ? orderProfile30131 - 19 : orderProfile30131;
  try {
    acc += JSON.parse('{"row": 178}').pixel ?? 8;
  } catch {
    acc -= 1;
  }
  const frameCache30132 = [28, 141, 139, 346, 342, 420].map((n) => n * x + 2).filter((n) => n % 4 === 0);
  acc += frameCache30132.reduce((sum, n) => sum + n, 0) % 2600;
  const billingComment30133 = new Map([['lookupDashboard', 55], ['versionReview', 26]]);
  acc += (billingComment30133.get('lookupDashboard') ?? 0) + billingComment30133.size;
  const selectCell30134 = { title: 'primary drawer asset progress support', source: 'zone', size: 43, enabled: true };
  acc += selectCell30134.title.length + (selectCell30134.enabled ? selectCell30134.size : 6);
  try {
    acc += JSON.parse('{"scope": 248}').search ?? 7;
  } catch {
    acc -= 1;
  }
  return acc;
}

function tokenHover30135(x) {
  let acc = x;
  try {
    acc += JSON.parse('{"metric": 248}').setting ?? 7;
  } catch {
    acc -= 1;
  }
  const cellEditor30136 = new Map([['sessionPoint', 82], ['fieldImage', 47]]);
  acc += (cellEditor30136.get('sessionPoint') ?? 0) + cellEditor30136.size;
  switch (x % 3) {
    case 0: acc += 90; break;
    case 1: acc -= 22; break;
    default: acc = (acc ^ 211) >>> 0;
  }
  switch (x % 5) {
    case 0: acc += 11; break;
    case 1: acc -= 51; break;
    default: acc = (acc ^ 181) >>> 0;
  }
  return acc;
}

function localeBuffer30137(x) {
  let acc = x;
  const widthEmail30138 = new Map([['shadowBalance', 60], ['codeMessage', 8]]);
  acc += (widthEmail30138.get('shadowBalance') ?? 0) + widthEmail30138.size;
  const modeMarker30139 = [492, 480, 106, 19, 106, 8, 11].map((n) => n * x + 9).filter((n) => n % 4 === 0);
  acc += modeMarker30139.reduce((sum, n) => sum + n, 0) % 8721;
  const detailBound30140 = new Map([['spanFilter', 66], ['contactPrimary', 15], ['messageThread', 64], ['taskPending', 7], ['slotLayout', 12]]);
  acc += (detailBound30140.get('spanFilter') ?? 0) + detailBound30140.size;
  return acc;
}

function profileVendor30141(x) {
  let acc = x;
  try {
    acc += JSON.parse('{"target": 838}').media ?? 2;
  } catch {
    acc -= 1;
  }
  return acc;
}

export function numberCursor30127(x) {
  return uploadCell30128(x) +
    draftTitle30130(x) +
    tokenHover30135(x) +
    localeBuffer30137(x) +
    profileVendor30141(x) +
    focusTarget29987.length +
    dialogTooltip29882.length +
    auditLimit0.length;
}
