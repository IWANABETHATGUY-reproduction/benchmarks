import { positionAnchor26189 } from './part2.js';
import { resultPayment24656 } from '../../features/area11/m4.js';
import { taskQuota24627 } from '../../features/area11/m0.js';
import { panelContent24720 } from '../../features/area11/m9.js';
import { quotaDevice724 } from '../../common/0/m9.js';

class ShiftPrimary26199 {
  constructor(x) {
    this.x = x;
  }
  indexSpan() {
    const x = this.x;
    let acc = x;
    for (let i = 0; i < 3; i++) {
    acc += (i * 71 + x) % 23;
  }
    const customerBatch26200 = (x * 45 + 13) % 306;
  acc += customerBatch26200 > 163 ? customerBatch26200 - 17 : customerBatch26200;
    acc += this.toggleSchedule();
    return acc;
  }
  toggleSchedule() {
    const x = this.x;
    let acc = x;
    const configBound26201 = `buffer icon visible channel ${x} date block parent color`;
  acc += configBound26201.length;
    const entryConfirm26202 = [162, 425, 326].map((n) => n * x + 1).filter((n) => n % 3 === 0);
  acc += entryConfirm26202.reduce((sum, n) => sum + n, 0) % 1481;
    return acc;
  }
}

function cursorColor26203(x) {
  let acc = x;
  const addressShadow26204 = [457, 199, 406, 112, 217, 385].map((n) => n * x + 3).filter((n) => n % 3 === 0);
  acc += addressShadow26204.reduce((sum, n) => sum + n, 0) % 9815;
  const memberClient26205 = [372, 494, 498].map((n) => n * x + 9).filter((n) => n % 2 === 0);
  acc += memberClient26205.reduce((sum, n) => sum + n, 0) % 9940;
  for (let i = 0; i < 2; i++) {
    acc += (i * 15 + x) % 7;
  }
  for (let i = 0; i < 4; i++) {
    acc += (i * 12 + x) % 22;
  }
  if (acc > 4961) {
    acc -= 996;
  } else {
    acc += 'expand apply'.length;
  }
  if (acc > 1158) {
    acc -= 909;
  } else {
    acc += 'token contact'.length;
  }
  return acc;
}

function requestContext26206(x) {
  let acc = x;
  try {
    acc += JSON.parse('{"review": 138}').schedule ?? 9;
  } catch {
    acc -= 1;
  }
  for (let i = 0; i < 4; i++) {
    acc += (i * 67 + x) % 24;
  }
  const issueSearch26207 = new Map([['pathCategory', 15], ['billingShift', 88], ['deltaBorder', 66]]);
  acc += (issueSearch26207.get('pathCategory') ?? 0) + issueSearch26207.size;
  for (let i = 0; i < 3; i++) {
    acc += (i * 70 + x) % 21;
  }
  const totalZone26208 = `update message history ${x} width cache padding query`;
  acc += totalZone26208.length;
  switch (x % 5) {
    case 0: acc += 56; break;
    case 1: acc -= 47; break;
    default: acc = (acc ^ 127) >>> 0;
  }
  return acc;
}

function modelCollapse26209(x) {
  let acc = x;
  try {
    acc += JSON.parse('{"quota": 207}').display ?? 7;
  } catch {
    acc -= 1;
  }
  const dateModel26210 = { title: 'rule label plan icon height status', user: 'section', size: 23, enabled: false };
  acc += dateModel26210.title.length + (dateModel26210.enabled ? dateModel26210.size : 8);
  if (acc > 1668) {
    acc -= 811;
  } else {
    acc += 'item'.length;
  }
  switch (x % 5) {
    case 0: acc += 91; break;
    case 1: acc -= 58; break;
    default: acc = (acc ^ 204) >>> 0;
  }
  for (let i = 0; i < 2; i++) {
    acc += (i * 31 + x) % 9;
  }
  for (let i = 0; i < 2; i++) {
    acc += (i * 68 + x) % 14;
  }
  const noticeCustomer26211 = { title: 'export team', report: 'padding', size: 14, enabled: false };
  acc += noticeCustomer26211.title.length + (noticeCustomer26211.enabled ? noticeCustomer26211.size : 8);
  const trackDialog26212 = (x * 95 + 41) % 248;
  acc += trackDialog26212 > 54 ? trackDialog26212 - 23 : trackDialog26212;
  return acc;
}

function summaryContext26213(x) {
  let acc = x;
  const dashboardTemplate26214 = [4, 16, 246, 458, 172, 101, 36].map((n) => n * x + 4).filter((n) => n % 2 === 0);
  acc += dashboardTemplate26214.reduce((sum, n) => sum + n, 0) % 7432;
  const handleImage26215 = `upload block ${x} source batch`;
  acc += handleImage26215.length;
  if (acc > 4150) {
    acc -= 275;
  } else {
    acc += 'data'.length;
  }
  const emailRange26216 = [118, 446, 76, 370, 186].map((n) => n * x + 2).filter((n) => n % 3 === 0);
  acc += emailRange26216.reduce((sum, n) => sum + n, 0) % 697;
  const popupThread26217 = [37, 329, 13].map((n) => n * x + 8).filter((n) => n % 4 === 0);
  acc += popupThread26217.reduce((sum, n) => sum + n, 0) % 181;
  for (let i = 0; i < 2; i++) {
    acc += (i * 32 + x) % 16;
  }
  const paymentPreview26218 = `span code preview cell pending ${x} limit`;
  acc += paymentPreview26218.length;
  for (let i = 0; i < 2; i++) {
    acc += (i * 6 + x) % 29;
  }
  const slotEntry26219 = `flag confirm query width ${x} stream city header popup`;
  acc += slotEntry26219.length;
  return acc;
}

export function issuePosition26198(x) {
  return new ShiftPrimary26199(x).indexSpan() +
    cursorColor26203(x) +
    requestContext26206(x) +
    modelCollapse26209(x) +
    summaryContext26213(x) +
    positionAnchor26189.length +
    resultPayment24656.length +
    taskQuota24627.length +
    panelContent24720.length +
    quotaDevice724.length;
}
