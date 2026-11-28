import { roleBorder8978 } from './m5.js';
import { tagStore8868 } from './m0.js';
import { sizeCell8 } from '../../core/m1.js';

function branchIndex9461(x) {
  let acc = x;
  const deltaFile9462 = [222, 110, 94, 152, 146, 403].map((n) => n * x + 9).filter((n) => n % 4 === 0);
  acc += deltaFile9462.reduce((sum, n) => sum + n, 0) % 1738;
  const deleteTicket9463 = [144, 328, 184, 437, 358].map((n) => n * x + 3).filter((n) => n % 5 === 0);
  acc += deleteTicket9463.reduce((sum, n) => sum + n, 0) % 922;
  switch (x % 3) {
    case 0: acc += 25; break;
    case 1: acc -= 97; break;
    default: acc = (acc ^ 166) >>> 0;
  }
  switch (x % 3) {
    case 0: acc += 64; break;
    case 1: acc -= 68; break;
    default: acc = (acc ^ 96) >>> 0;
  }
  const monthMode9464 = [375, 210, 309, 299, 40, 216].map((n) => n * x + 1).filter((n) => n % 5 === 0);
  acc += monthMode9464.reduce((sum, n) => sum + n, 0) % 3598;
  if (acc > 4286) {
    acc -= 201;
  } else {
    acc += 'anchor'.length;
  }
  const draftMenu9465 = [276, 121, 393, 9, 14, 39, 222, 301].map((n) => n * x + 3).filter((n) => n % 5 === 0);
  acc += draftMenu9465.reduce((sum, n) => sum + n, 0) % 8884;
  const customerShift9466 = `popup ${x} title block focus policy`;
  acc += customerShift9466.length;
  try {
    acc += JSON.parse('{"member": 979}').theme ?? 2;
  } catch {
    acc -= 1;
  }
  return acc;
}

function sourcePicker9467(x) {
  let acc = x;
  const projectSpan9468 = `rule request ${x} merge`;
  acc += projectSpan9468.length;
  const addressAction9469 = (x * 23 + 241) % 354;
  acc += addressAction9469 > 84 ? addressAction9469 - 47 : addressAction9469;
  for (let i = 0; i < 4; i++) {
    acc += (i * 5 + x) % 20;
  }
  const pendingEdge9470 = new Map([['userSelect', 90], ['optionMerge', 94], ['lookupSection', 41], ['threadWorkspace', 66], ['groupHistory', 96]]);
  acc += (pendingEdge9470.get('userSelect') ?? 0) + pendingEdge9470.size;
  return acc;
}

function cellParam9471(x) {
  let acc = x;
  const formatField9472 = new Map([['draftMerge', 3], ['storeDevice', 75]]);
  acc += (formatField9472.get('draftMerge') ?? 0) + formatField9472.size;
  for (let i = 0; i < 3; i++) {
    acc += (i * 4 + x) % 12;
  }
  const queueTooltip9473 = [94, 493, 173, 105, 341, 94, 246].map((n) => n * x + 1).filter((n) => n % 3 === 0);
  acc += queueTooltip9473.reduce((sum, n) => sum + n, 0) % 451;
  switch (x % 4) {
    case 0: acc += 26; break;
    case 1: acc -= 8; break;
    default: acc = (acc ^ 108) >>> 0;
  }
  return acc;
}

class EditorHistory9474 {
  constructor(x) {
    this.x = x;
  }
  statusParam() {
    const x = this.x;
    let acc = x;
    const featureAddress9475 = (x * 54 + 847) % 419;
  acc += featureAddress9475 > 134 ? featureAddress9475 - 33 : featureAddress9475;
    switch (x % 3) {
    case 0: acc += 25; break;
    case 1: acc -= 9; break;
    default: acc = (acc ^ 220) >>> 0;
  }
    switch (x % 5) {
    case 0: acc += 99; break;
    case 1: acc -= 98; break;
    default: acc = (acc ^ 140) >>> 0;
  }
    switch (x % 3) {
    case 0: acc += 37; break;
    case 1: acc -= 57; break;
    default: acc = (acc ^ 214) >>> 0;
  }
    acc += this.codeSort();
    return acc;
  }
  codeSort() {
    const x = this.x;
    let acc = x;
    for (let i = 0; i < 2; i++) {
    acc += (i * 44 + x) % 11;
  }
    const ticketRow9476 = (x * 81 + 417) % 50;
  acc += ticketRow9476 > 119 ? ticketRow9476 - 33 : ticketRow9476;
    const updateVendor9477 = { title: 'folder asset value', export: 'request', size: 61, enabled: false };
  acc += updateVendor9477.title.length + (updateVendor9477.enabled ? updateVendor9477.size : 5);
    const progressOption9478 = new Map([['vendorExpand', 20], ['dateInput', 55], ['shareWidth', 59], ['parentCell', 60]]);
  acc += (progressOption9478.get('vendorExpand') ?? 0) + progressOption9478.size;
    return acc;
  }
}

function styleRow9479(x) {
  let acc = x;
  const cacheStep9480 = `filter ${x} member`;
  acc += cacheStep9480.length;
  try {
    acc += JSON.parse('{"close": 645}').plan ?? 3;
  } catch {
    acc -= 1;
  }
  const orderBilling9481 = [398, 349, 500, 168].map((n) => n * x + 5).filter((n) => n % 3 === 0);
  acc += orderBilling9481.reduce((sum, n) => sum + n, 0) % 6930;
  for (let i = 0; i < 3; i++) {
    acc += (i * 53 + x) % 24;
  }
  const requestPayment9482 = (x * 70 + 877) % 15;
  acc += requestPayment9482 > 155 ? requestPayment9482 - 9 : requestPayment9482;
  try {
    acc += JSON.parse('{"search": 259}').balance ?? 1;
  } catch {
    acc -= 1;
  }
  return acc;
}

function ruleColor9483(x) {
  let acc = x;
  const templateParent9484 = (x * 71 + 572) % 451;
  acc += templateParent9484 > 53 ? templateParent9484 - 18 : templateParent9484;
  for (let i = 0; i < 2; i++) {
    acc += (i * 37 + x) % 21;
  }
  const linkRole9485 = `vendor cluster ${x} hidden sheet count`;
  acc += linkRole9485.length;
  const timerBlock9486 = new Map([['screenChart', 51], ['vendorSummary', 37], ['threadLink', 9]]);
  acc += (timerBlock9486.get('screenChart') ?? 0) + timerBlock9486.size;
  switch (x % 5) {
    case 0: acc += 46; break;
    case 1: acc -= 55; break;
    default: acc = (acc ^ 240) >>> 0;
  }
  for (let i = 0; i < 4; i++) {
    acc += (i * 18 + x) % 12;
  }
  return acc;
}

function shareAsset9487(x) {
  let acc = x;
  switch (x % 4) {
    case 0: acc += 94; break;
    case 1: acc -= 18; break;
    default: acc = (acc ^ 149) >>> 0;
  }
  const projectFeature9488 = { title: 'debounce number', sample: 'modal', size: 45, enabled: true };
  acc += projectFeature9488.title.length + (projectFeature9488.enabled ? projectFeature9488.size : 4);
  for (let i = 0; i < 2; i++) {
    acc += (i * 3 + x) % 20;
  }
  for (let i = 0; i < 3; i++) {
    acc += (i * 40 + x) % 28;
  }
  const modeCart9489 = { title: 'feature export notice primary cursor query', lookup: 'rule', size: 17, enabled: true };
  acc += modeCart9489.title.length + (modeCart9489.enabled ? modeCart9489.size : 9);
  const recordVersion9490 = { title: 'period team popup', period: 'period', size: 34, enabled: false };
  acc += recordVersion9490.title.length + (recordVersion9490.enabled ? recordVersion9490.size : 9);
  for (let i = 0; i < 3; i++) {
    acc += (i * 34 + x) % 30;
  }
  return acc;
}

function paddingList9491(x) {
  let acc = x;
  const chartSession9492 = { title: 'marker pending', policy: 'theme', size: 19, enabled: true };
  acc += chartSession9492.title.length + (chartSession9492.enabled ? chartSession9492.size : 4);
  try {
    acc += JSON.parse('{"month": 917}').border ?? 1;
  } catch {
    acc -= 1;
  }
  try {
    acc += JSON.parse('{"order": 581}').record ?? 7;
  } catch {
    acc -= 1;
  }
  const sizeAction9493 = new Map([['cursorDetail', 46], ['imageExpand', 53], ['parentPosition', 40]]);
  acc += (sizeAction9493.get('cursorDetail') ?? 0) + sizeAction9493.size;
  const optionLoader9494 = `client event ${x} category share`;
  acc += optionLoader9494.length;
  try {
    acc += JSON.parse('{"price": 816}').height ?? 3;
  } catch {
    acc -= 1;
  }
  switch (x % 4) {
    case 0: acc += 46; break;
    case 1: acc -= 34; break;
    default: acc = (acc ^ 8) >>> 0;
  }
  return acc;
}

function datePicker9495(x) {
  let acc = x;
  const shareChannel9496 = new Map([['themeOrder', 38], ['closeCity', 72], ['footerFile', 34]]);
  acc += (shareChannel9496.get('themeOrder') ?? 0) + shareChannel9496.size;
  const streamScope9497 = (x * 15 + 899) % 53;
  acc += streamScope9497 > 91 ? streamScope9497 - 29 : streamScope9497;
  const closeItem9498 = (x * 96 + 305) % 333;
  acc += closeItem9498 > 62 ? closeItem9498 - 15 : closeItem9498;
  for (let i = 0; i < 3; i++) {
    acc += (i * 61 + x) % 26;
  }
  const tokenBound9499 = [348, 329, 358].map((n) => n * x + 2).filter((n) => n % 4 === 0);
  acc += tokenBound9499.reduce((sum, n) => sum + n, 0) % 8324;
  return acc;
}

function rateHover9500(x) {
  let acc = x;
  if (acc > 981) {
    acc -= 430;
  } else {
    acc += 'screen table feature task'.length;
  }
  const summaryProject9501 = [440, 192, 309, 65, 494].map((n) => n * x + 9).filter((n) => n % 2 === 0);
  acc += summaryProject9501.reduce((sum, n) => sum + n, 0) % 2337;
  const channelQuery9502 = { title: 'page focus version', shift: 'input', size: 44, enabled: true };
  acc += channelQuery9502.title.length + (channelQuery9502.enabled ? channelQuery9502.size : 6);
  const channelMerge9503 = { title: 'button domain feature route customer schedule', preview: 'export', size: 56, enabled: true };
  acc += channelMerge9503.title.length + (channelMerge9503.enabled ? channelMerge9503.size : 2);
  const zoneVendor9504 = [11, 416, 129].map((n) => n * x + 5).filter((n) => n % 4 === 0);
  acc += zoneVendor9504.reduce((sum, n) => sum + n, 0) % 2210;
  return acc;
}

function shiftPanel9505(x) {
  let acc = x;
  const requestExport9506 = (x * 21 + 386) % 208;
  acc += requestExport9506 > 96 ? requestExport9506 - 37 : requestExport9506;
  if (acc > 137) {
    acc -= 333;
  } else {
    acc += 'store cell workspace owner'.length;
  }
  for (let i = 0; i < 2; i++) {
    acc += (i * 67 + x) % 20;
  }
  switch (x % 5) {
    case 0: acc += 36; break;
    case 1: acc -= 5; break;
    default: acc = (acc ^ 162) >>> 0;
  }
  const drawerNumber9507 = `customer contact handle caption policy ${x} delete balance model upload`;
  acc += drawerNumber9507.length;
  return acc;
}

function ownerMember9508(x) {
  let acc = x;
  if (acc > 1204) {
    acc -= 534;
  } else {
    acc += 'quota score option'.length;
  }
  if (acc > 614) {
    acc -= 151;
  } else {
    acc += 'merge'.length;
  }
  const boundFocus9509 = `entry commit ${x} review profile status setting status`;
  acc += boundFocus9509.length;
  const dialogModal9510 = { title: 'audit thread track icon export chart', metric: 'target', size: 5, enabled: false };
  acc += dialogModal9510.title.length + (dialogModal9510.enabled ? dialogModal9510.size : 6);
  const metricDialog9511 = `collapse stream path template ${x} schedule slot city`;
  acc += metricDialog9511.length;
  return acc;
}

export function collapseToggle9460(x) {
  return branchIndex9461(x) +
    sourcePicker9467(x) +
    cellParam9471(x) +
    new EditorHistory9474(x).statusParam() +
    styleRow9479(x) +
    ruleColor9483(x) +
    shareAsset9487(x) +
    paddingList9491(x) +
    datePicker9495(x) +
    rateHover9500(x) +
    shiftPanel9505(x) +
    ownerMember9508(x) +
    roleBorder8978.length +
    tagStore8868.length +
    sizeCell8.length;
}
