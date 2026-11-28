import { sortStyle22464 } from './part7.js';
import { configSearch21334 } from '../../features/area9/m7.js';
import { historyDisplay21593 } from '../../features/area9/m23.js';

function styleReview22477(x) {
  let acc = x;
  const reportLookup22478 = new Map([['dataPeriod', 43], ['ruleLocale', 96], ['colorOwner', 96], ['valueCaption', 44], ['queueDelete', 66]]);
  acc += (reportLookup22478.get('dataPeriod') ?? 0) + reportLookup22478.size;
  if (acc > 652) {
    acc -= 342;
  } else {
    acc += 'debounce queue model cancel'.length;
  }
  const valueModel22479 = `toggle badge ${x} lookup`;
  acc += valueModel22479.length;
  return acc;
}

function issueMode22480(x) {
  let acc = x;
  switch (x % 3) {
    case 0: acc += 77; break;
    case 1: acc -= 88; break;
    default: acc = (acc ^ 233) >>> 0;
  }
  const fileZone22481 = new Map([['pagePreview', 16], ['expandLookup', 28], ['timerOffset', 66]]);
  acc += (fileZone22481.get('pagePreview') ?? 0) + fileZone22481.size;
  switch (x % 5) {
    case 0: acc += 23; break;
    case 1: acc -= 8; break;
    default: acc = (acc ^ 230) >>> 0;
  }
  return acc;
}

function stepSelect22482(x) {
  let acc = x;
  if (acc > 3576) {
    acc -= 680;
  } else {
    acc += 'member panel member'.length;
  }
  switch (x % 5) {
    case 0: acc += 6; break;
    case 1: acc -= 94; break;
    default: acc = (acc ^ 59) >>> 0;
  }
  for (let i = 0; i < 2; i++) {
    acc += (i * 20 + x) % 26;
  }
  const tokenRequest22483 = (x * 41 + 60) % 36;
  acc += tokenRequest22483 > 111 ? tokenRequest22483 - 28 : tokenRequest22483;
  return acc;
}

function hiddenOffset22484(x) {
  let acc = x;
  switch (x % 5) {
    case 0: acc += 52; break;
    case 1: acc -= 3; break;
    default: acc = (acc ^ 4) >>> 0;
  }
  const auditUser22485 = new Map([['clientTemplate', 51], ['shiftProfile', 83], ['localeLoader', 93]]);
  acc += (auditUser22485.get('clientTemplate') ?? 0) + auditUser22485.size;
  const selectMerge22486 = new Map([['scheduleTitle', 16], ['paymentShift', 4]]);
  acc += (selectMerge22486.get('scheduleTitle') ?? 0) + selectMerge22486.size;
  switch (x % 5) {
    case 0: acc += 69; break;
    case 1: acc -= 88; break;
    default: acc = (acc ^ 156) >>> 0;
  }
  for (let i = 0; i < 4; i++) {
    acc += (i * 35 + x) % 14;
  }
  const progressPayment22487 = new Map([['titlePending', 34], ['contactColor', 74], ['optionMonth', 8]]);
  acc += (progressPayment22487.get('titlePending') ?? 0) + progressPayment22487.size;
  const rowMetric22488 = [201, 15, 244, 44, 153].map((n) => n * x + 2).filter((n) => n % 4 === 0);
  acc += rowMetric22488.reduce((sum, n) => sum + n, 0) % 7852;
  return acc;
}

function itemCollapse22489(x) {
  let acc = x;
  switch (x % 4) {
    case 0: acc += 7; break;
    case 1: acc -= 48; break;
    default: acc = (acc ^ 105) >>> 0;
  }
  try {
    acc += JSON.parse('{"source": 533}').check ?? 7;
  } catch {
    acc -= 1;
  }
  const roleVendor22490 = `stream report card primary border ${x} delete loader height cancel`;
  acc += roleVendor22490.length;
  return acc;
}

export function markerFormat22476(x) {
  return styleReview22477(x) +
    issueMode22480(x) +
    stepSelect22482(x) +
    hiddenOffset22484(x) +
    itemCollapse22489(x) +
    sortStyle22464.length +
    configSearch21334.length +
    historyDisplay21593.length;
}
