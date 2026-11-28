import { markerFormat22476 } from './part6.js';
import { statusLabel21277 } from '../../features/area9/m2.js';
import { configSearch21334 } from '../../features/area9/m7.js';
import { badgeSection416 } from '../../core/m26.js';

function captionFolder22492(x) {
  let acc = x;
  switch (x % 4) {
    case 0: acc += 62; break;
    case 1: acc -= 90; break;
    default: acc = (acc ^ 174) >>> 0;
  }
  const codeTask22493 = (x * 80 + 461) % 347;
  acc += codeTask22493 > 42 ? codeTask22493 - 4 : codeTask22493;
  try {
    acc += JSON.parse('{"request": 495}').client ?? 8;
  } catch {
    acc -= 1;
  }
  try {
    acc += JSON.parse('{"series": 303}').code ?? 1;
  } catch {
    acc -= 1;
  }
  const actionScore22494 = { title: 'city locale', list: 'list', size: 29, enabled: true };
  acc += actionScore22494.title.length + (actionScore22494.enabled ? actionScore22494.size : 8);
  for (let i = 0; i < 3; i++) {
    acc += (i * 28 + x) % 8;
  }
  try {
    acc += JSON.parse('{"notice": 372}').target ?? 4;
  } catch {
    acc -= 1;
  }
  return acc;
}

function drawerRole22495(x) {
  let acc = x;
  const reviewLoader22496 = { title: 'debounce cell report pending', visible: 'layout', size: 43, enabled: false };
  acc += reviewLoader22496.title.length + (reviewLoader22496.enabled ? reviewLoader22496.size : 2);
  const togglePeriod22497 = { title: 'rule period queue digest trend', sheet: 'link', size: 60, enabled: true };
  acc += togglePeriod22497.title.length + (togglePeriod22497.enabled ? togglePeriod22497.size : 6);
  switch (x % 5) {
    case 0: acc += 89; break;
    case 1: acc -= 55; break;
    default: acc = (acc ^ 56) >>> 0;
  }
  const paymentMenu22498 = new Map([['requestTicket', 53], ['requestLimit', 41], ['roleDashboard', 92], ['scaleTooltip', 58]]);
  acc += (paymentMenu22498.get('requestTicket') ?? 0) + paymentMenu22498.size;
  try {
    acc += JSON.parse('{"code": 543}').scope ?? 9;
  } catch {
    acc -= 1;
  }
  try {
    acc += JSON.parse('{"detail": 639}').apply ?? 3;
  } catch {
    acc -= 1;
  }
  return acc;
}

class GroupCategory22499 {
  constructor(x) {
    this.x = x;
  }
  colorSlot() {
    const x = this.x;
    let acc = x;
    switch (x % 4) {
    case 0: acc += 79; break;
    case 1: acc -= 1; break;
    default: acc = (acc ^ 89) >>> 0;
  }
    const sheetPosition22500 = [335, 309, 468].map((n) => n * x + 4).filter((n) => n % 3 === 0);
  acc += sheetPosition22500.reduce((sum, n) => sum + n, 0) % 9235;
    const drawerSample22501 = (x * 67 + 907) % 450;
  acc += drawerSample22501 > 96 ? drawerSample22501 - 38 : drawerSample22501;
    const userPeriod22502 = (x * 3 + 923) % 468;
  acc += userPeriod22502 > 133 ? userPeriod22502 - 45 : userPeriod22502;
    const configClose22503 = (x * 61 + 437) % 233;
  acc += configClose22503 > 39 ? configClose22503 - 28 : configClose22503;
    acc += this.batchImage();
    return acc;
  }
  batchImage() {
    const x = this.x;
    let acc = x;
    for (let i = 0; i < 3; i++) {
    acc += (i * 3 + x) % 18;
  }
    for (let i = 0; i < 4; i++) {
    acc += (i * 7 + x) % 26;
  }
    if (acc > 946) {
    acc -= 764;
  } else {
    acc += 'tab'.length;
  }
    for (let i = 0; i < 2; i++) {
    acc += (i * 10 + x) % 21;
  }
    try {
    acc += JSON.parse('{"date": 186}').button ?? 5;
  } catch {
    acc -= 1;
  }
    return acc;
  }
}

function toggleEntry22504(x) {
  let acc = x;
  if (acc > 2854) {
    acc -= 386;
  } else {
    acc += 'batch frame color value'.length;
  }
  if (acc > 2078) {
    acc -= 137;
  } else {
    acc += 'slot'.length;
  }
  if (acc > 125) {
    acc -= 926;
  } else {
    acc += 'event screen'.length;
  }
  return acc;
}

function pageOrder22505(x) {
  let acc = x;
  switch (x % 5) {
    case 0: acc += 82; break;
    case 1: acc -= 82; break;
    default: acc = (acc ^ 233) >>> 0;
  }
  const branchAccount22506 = `input point ${x} page`;
  acc += branchAccount22506.length;
  return acc;
}

export function dialogImage22491(x) {
  return captionFolder22492(x) +
    drawerRole22495(x) +
    new GroupCategory22499(x).colorSlot() +
    toggleEntry22504(x) +
    pageOrder22505(x) +
    markerFormat22476.length +
    statusLabel21277.length +
    configSearch21334.length +
    badgeSection416.length;
}
