import { orderIndex8939 } from './m3.js';
import { shiftShadow8924 } from './m2.js';
import { routePosition332 } from '../../core/m20.js';
import { cartCategory631 } from '../../common/0/m0.js';

function heightList9214(x) {
  let acc = x;
  for (let i = 0; i < 2; i++) {
    acc += (i * 26 + x) % 31;
  }
  if (acc > 2725) {
    acc -= 131;
  } else {
    acc += 'parent tab domain style'.length;
  }
  const slotRange9215 = (x * 85 + 696) % 389;
  acc += slotRange9215 > 18 ? slotRange9215 - 3 : slotRange9215;
  for (let i = 0; i < 2; i++) {
    acc += (i * 24 + x) % 29;
  }
  const childTrend9216 = { title: 'visible debounce folder cluster invoice', digest: 'page', size: 35, enabled: true };
  acc += childTrend9216.title.length + (childTrend9216.enabled ? childTrend9216.size : 3);
  switch (x % 5) {
    case 0: acc += 34; break;
    case 1: acc -= 31; break;
    default: acc = (acc ^ 22) >>> 0;
  }
  const menuBuffer9217 = (x * 69 + 312) % 42;
  acc += menuBuffer9217 > 167 ? menuBuffer9217 - 27 : menuBuffer9217;
  return acc;
}

function numberModal9218(x) {
  let acc = x;
  try {
    acc += JSON.parse('{"visible": 209}').block ?? 5;
  } catch {
    acc -= 1;
  }
  const optionSession9219 = [234, 284, 471, 351, 89, 44, 224, 142].map((n) => n * x + 3).filter((n) => n % 3 === 0);
  acc += optionSession9219.reduce((sum, n) => sum + n, 0) % 1574;
  switch (x % 5) {
    case 0: acc += 50; break;
    case 1: acc -= 51; break;
    default: acc = (acc ^ 76) >>> 0;
  }
  const balanceTab9220 = { title: 'summary section issue query progress ticket', menu: 'ticket', size: 8, enabled: true };
  acc += balanceTab9220.title.length + (balanceTab9220.enabled ? balanceTab9220.size : 7);
  const invoiceDomain9221 = (x * 56 + 152) % 106;
  acc += invoiceDomain9221 > 189 ? invoiceDomain9221 - 2 : invoiceDomain9221;
  try {
    acc += JSON.parse('{"batch": 593}').status ?? 6;
  } catch {
    acc -= 1;
  }
  try {
    acc += JSON.parse('{"border": 488}').picker ?? 1;
  } catch {
    acc -= 1;
  }
  const mergeScreen9222 = `context content option active ${x} action`;
  acc += mergeScreen9222.length;
  for (let i = 0; i < 2; i++) {
    acc += (i * 35 + x) % 28;
  }
  return acc;
}

class ClusterMenu9223 {
  constructor(x) {
    this.x = x;
  }
  iconContext() {
    const x = this.x;
    let acc = x;
    try {
    acc += JSON.parse('{"confirm": 204}').version ?? 3;
  } catch {
    acc -= 1;
  }
    switch (x % 3) {
    case 0: acc += 99; break;
    case 1: acc -= 34; break;
    default: acc = (acc ^ 29) >>> 0;
  }
    const memberDisplay9224 = `issue sort ${x} period client`;
  acc += memberDisplay9224.length;
    try {
    acc += JSON.parse('{"notice": 966}').document ?? 8;
  } catch {
    acc -= 1;
  }
    return acc;
  }
}

class CalendarLocale9225 {
  constructor(x) {
    this.x = x;
  }
  batchDocument() {
    const x = this.x;
    let acc = x;
    const trackRange9226 = (x * 22 + 878) % 294;
  acc += trackRange9226 > 106 ? trackRange9226 - 32 : trackRange9226;
    try {
    acc += JSON.parse('{"device": 244}').shadow ?? 3;
  } catch {
    acc -= 1;
  }
    const branchDebounce9227 = { title: 'config upload', domain: 'account', size: 41, enabled: true };
  acc += branchDebounce9227.title.length + (branchDebounce9227.enabled ? branchDebounce9227.size : 6);
    acc += this.rangeOrder();
    acc += this.storeField();
    return acc;
  }
  rangeOrder() {
    const x = this.x;
    let acc = x;
    const titleMode9228 = [160, 186, 422].map((n) => n * x + 7).filter((n) => n % 4 === 0);
  acc += titleMode9228.reduce((sum, n) => sum + n, 0) % 9691;
    const seriesExpand9229 = new Map([['cursorPanel', 28], ['roleModel', 42], ['cartSchedule', 67], ['periodBilling', 24]]);
  acc += (seriesExpand9229.get('cursorPanel') ?? 0) + seriesExpand9229.size;
    const projectTicket9230 = [440, 390, 362, 393, 343].map((n) => n * x + 8).filter((n) => n % 3 === 0);
  acc += projectTicket9230.reduce((sum, n) => sum + n, 0) % 5197;
    return acc;
  }
  storeField() {
    const x = this.x;
    let acc = x;
    const chartDevice9231 = `document loader ${x} media format footer count bound`;
  acc += chartDevice9231.length;
    if (acc > 682) {
    acc -= 587;
  } else {
    acc += 'export'.length;
  }
    const balanceScreen9232 = [450, 500, 423, 38, 117, 312].map((n) => n * x + 3).filter((n) => n % 5 === 0);
  acc += balanceScreen9232.reduce((sum, n) => sum + n, 0) % 5986;
    return acc;
  }
}

function bannerExpand9233(x) {
  let acc = x;
  try {
    acc += JSON.parse('{"issue": 166}').target ?? 7;
  } catch {
    acc -= 1;
  }
  return acc;
}

export function contactAmount9213(x) {
  return heightList9214(x) +
    numberModal9218(x) +
    new ClusterMenu9223(x).iconContext() +
    new CalendarLocale9225(x).batchDocument() +
    bannerExpand9233(x) +
    orderIndex8939.length +
    shiftShadow8924.length +
    routePosition332.length +
    cartCategory631.length;
}
