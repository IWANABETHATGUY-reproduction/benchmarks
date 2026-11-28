import { queryMarker8734 } from './part2.js';
import { paymentIcon7330 } from '../../features/area1/m0.js';
import { scheduleContent7379 } from '../../features/area1/m4.js';

function offsetAccount8767(x) {
  let acc = x;
  const lookupChart8768 = [387, 470, 477, 285, 380].map((n) => n * x + 4).filter((n) => n % 5 === 0);
  acc += lookupChart8768.reduce((sum, n) => sum + n, 0) % 3589;
  switch (x % 5) {
    case 0: acc += 60; break;
    case 1: acc -= 45; break;
    default: acc = (acc ^ 118) >>> 0;
  }
  for (let i = 0; i < 2; i++) {
    acc += (i * 16 + x) % 8;
  }
  if (acc > 3712) {
    acc -= 843;
  } else {
    acc += 'progress result lookup version'.length;
  }
  const supportFrame8769 = [320, 413, 15, 493, 155, 176, 475, 199].map((n) => n * x + 5).filter((n) => n % 5 === 0);
  acc += supportFrame8769.reduce((sum, n) => sum + n, 0) % 6932;
  for (let i = 0; i < 2; i++) {
    acc += (i * 69 + x) % 19;
  }
  return acc;
}

function routeExport8770(x) {
  let acc = x;
  try {
    acc += JSON.parse('{"report": 674}').list ?? 2;
  } catch {
    acc -= 1;
  }
  const paymentShare8771 = `debounce ${x} branch button series`;
  acc += paymentShare8771.length;
  for (let i = 0; i < 3; i++) {
    acc += (i * 24 + x) % 22;
  }
  const cityTicket8772 = (x * 14 + 263) % 430;
  acc += cityTicket8772 > 179 ? cityTicket8772 - 19 : cityTicket8772;
  const metricPending8773 = new Map([['teamCommit', 57], ['actionFormat', 47], ['templateTask', 61], ['pendingSchedule', 83]]);
  acc += (metricPending8773.get('teamCommit') ?? 0) + metricPending8773.size;
  return acc;
}

function hoverEmail8774(x) {
  let acc = x;
  try {
    acc += JSON.parse('{"picker": 243}').filter ?? 5;
  } catch {
    acc -= 1;
  }
  try {
    acc += JSON.parse('{"vendor": 3}').scope ?? 4;
  } catch {
    acc -= 1;
  }
  const dialogHeader8775 = [96, 93, 118, 81, 126].map((n) => n * x + 3).filter((n) => n % 3 === 0);
  acc += dialogHeader8775.reduce((sum, n) => sum + n, 0) % 2347;
  for (let i = 0; i < 2; i++) {
    acc += (i * 14 + x) % 19;
  }
  for (let i = 0; i < 4; i++) {
    acc += (i * 23 + x) % 23;
  }
  try {
    acc += JSON.parse('{"folder": 701}').quota ?? 8;
  } catch {
    acc -= 1;
  }
  try {
    acc += JSON.parse('{"close": 574}').drawer ?? 4;
  } catch {
    acc -= 1;
  }
  return acc;
}

function entryStyle8776(x) {
  let acc = x;
  try {
    acc += JSON.parse('{"vendor": 251}').commit ?? 6;
  } catch {
    acc -= 1;
  }
  const captionFocus8777 = new Map([['detailUpdate', 49], ['viewDevice', 36]]);
  acc += (captionFocus8777.get('detailUpdate') ?? 0) + captionFocus8777.size;
  const optionError8778 = (x * 65 + 229) % 390;
  acc += optionError8778 > 144 ? optionError8778 - 6 : optionError8778;
  const sheetSection8779 = { title: 'style config source date span rule', table: 'header', size: 20, enabled: true };
  acc += sheetSection8779.title.length + (sheetSection8779.enabled ? sheetSection8779.size : 6);
  return acc;
}

export function checkToken8766(x) {
  return offsetAccount8767(x) +
    routeExport8770(x) +
    hoverEmail8774(x) +
    entryStyle8776(x) +
    queryMarker8734.length +
    paymentIcon7330.length +
    scheduleContent7379.length;
}
