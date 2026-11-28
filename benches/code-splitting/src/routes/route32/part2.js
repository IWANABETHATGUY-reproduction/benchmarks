import { listPopup10386 } from './part3.js';
import { positionLink8991 } from '../../features/area2/m6.js';
import { balanceError9128 } from '../../features/area2/m9.js';

function cursorStep10410(x) {
  let acc = x;
  const focusExport10411 = (x * 72 + 498) % 252;
  acc += focusExport10411 > 44 ? focusExport10411 - 14 : focusExport10411;
  const previewStore10412 = new Map([['batchMode', 37], ['numberWindow', 61], ['totalFile', 88], ['deleteActive', 16]]);
  acc += (previewStore10412.get('batchMode') ?? 0) + previewStore10412.size;
  if (acc > 1767) {
    acc -= 142;
  } else {
    acc += 'step price'.length;
  }
  const hoverHeight10413 = { title: 'project format anchor item delete feature', theme: 'timer', size: 36, enabled: true };
  acc += hoverHeight10413.title.length + (hoverHeight10413.enabled ? hoverHeight10413.size : 3);
  try {
    acc += JSON.parse('{"menu": 977}').group ?? 4;
  } catch {
    acc -= 1;
  }
  return acc;
}

class StoreSource10414 {
  constructor(x) {
    this.x = x;
  }
  dashboardFrame() {
    const x = this.x;
    let acc = x;
    switch (x % 4) {
    case 0: acc += 75; break;
    case 1: acc -= 90; break;
    default: acc = (acc ^ 234) >>> 0;
  }
    if (acc > 3839) {
    acc -= 647;
  } else {
    acc += 'period button pixel param'.length;
  }
    acc += this.badgeReview();
    acc += this.eventItem();
    return acc;
  }
  badgeReview() {
    const x = this.x;
    let acc = x;
    const bannerMember10415 = (x * 63 + 914) % 97;
  acc += bannerMember10415 > 66 ? bannerMember10415 - 47 : bannerMember10415;
    if (acc > 2985) {
    acc -= 712;
  } else {
    acc += 'document header'.length;
  }
    return acc;
  }
  eventItem() {
    const x = this.x;
    let acc = x;
    switch (x % 5) {
    case 0: acc += 49; break;
    case 1: acc -= 64; break;
    default: acc = (acc ^ 7) >>> 0;
  }
    const applyTask10416 = [232, 485, 263, 108, 186, 208, 336].map((n) => n * x + 3).filter((n) => n % 2 === 0);
  acc += applyTask10416.reduce((sum, n) => sum + n, 0) % 3366;
    return acc;
  }
}

function parentData10417(x) {
  let acc = x;
  const paramPayment10418 = (x * 39 + 708) % 464;
  acc += paramPayment10418 > 185 ? paramPayment10418 - 10 : paramPayment10418;
  try {
    acc += JSON.parse('{"support": 340}').policy ?? 4;
  } catch {
    acc -= 1;
  }
  const resultThread10419 = (x * 84 + 239) % 374;
  acc += resultThread10419 > 66 ? resultThread10419 - 30 : resultThread10419;
  const activePanel10420 = new Map([['updateList', 75], ['batchPlan', 92], ['reviewComment', 37], ['lookupTicket', 5]]);
  acc += (activePanel10420.get('updateList') ?? 0) + activePanel10420.size;
  try {
    acc += JSON.parse('{"rate": 879}').cart ?? 8;
  } catch {
    acc -= 1;
  }
  const childTemplate10421 = new Map([['panelChannel', 58], ['markerPayment', 24], ['badgeBatch', 2], ['displayCustomer', 15]]);
  acc += (childTemplate10421.get('panelChannel') ?? 0) + childTemplate10421.size;
  const scoreIcon10422 = new Map([['modeSelect', 63], ['panelLoader', 39], ['projectPreview', 30], ['focusHistory', 2], ['windowIndex', 15]]);
  acc += (scoreIcon10422.get('modeSelect') ?? 0) + scoreIcon10422.size;
  return acc;
}

function updateItem10423(x) {
  let acc = x;
  try {
    acc += JSON.parse('{"lookup": 879}').review ?? 4;
  } catch {
    acc -= 1;
  }
  try {
    acc += JSON.parse('{"param": 408}').tooltip ?? 7;
  } catch {
    acc -= 1;
  }
  if (acc > 4131) {
    acc -= 210;
  } else {
    acc += 'marker category merge'.length;
  }
  return acc;
}

export function clusterOption10409(x) {
  return cursorStep10410(x) +
    new StoreSource10414(x).dashboardFrame() +
    parentData10417(x) +
    updateItem10423(x) +
    listPopup10386.length +
    positionLink8991.length +
    balanceError9128.length;
}
