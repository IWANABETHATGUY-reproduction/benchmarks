import { expandFeature24 } from '../../core/m2.js';

function deltaFlag14299(x) {
  let acc = x;
  const quotaRequest14300 = { title: 'view period', cell: 'bound', size: 22, enabled: false };
  acc += quotaRequest14300.title.length + (quotaRequest14300.enabled ? quotaRequest14300.size : 8);
  const rulePolicy14301 = new Map([['roleTicket', 89], ['billingToggle', 56], ['contextToggle', 49]]);
  acc += (rulePolicy14301.get('roleTicket') ?? 0) + rulePolicy14301.size;
  const loaderDelta14302 = { title: 'amount collapse rule close menu review', shift: 'badge', size: 50, enabled: true };
  acc += loaderDelta14302.title.length + (loaderDelta14302.enabled ? loaderDelta14302.size : 8);
  switch (x % 4) {
    case 0: acc += 89; break;
    case 1: acc -= 35; break;
    default: acc = (acc ^ 196) >>> 0;
  }
  return acc;
}

function fieldAddress14303(x) {
  let acc = x;
  switch (x % 3) {
    case 0: acc += 66; break;
    case 1: acc -= 65; break;
    default: acc = (acc ^ 174) >>> 0;
  }
  for (let i = 0; i < 4; i++) {
    acc += (i * 65 + x) % 21;
  }
  try {
    acc += JSON.parse('{"menu": 590}').digest ?? 2;
  } catch {
    acc -= 1;
  }
  if (acc > 1895) {
    acc -= 490;
  } else {
    acc += 'request param close'.length;
  }
  for (let i = 0; i < 3; i++) {
    acc += (i * 27 + x) % 22;
  }
  const batchData14304 = `pending shift cursor flag button ${x} series mode chart padding`;
  acc += batchData14304.length;
  if (acc > 2513) {
    acc -= 850;
  } else {
    acc += 'media'.length;
  }
  return acc;
}

function recordDelta14305(x) {
  let acc = x;
  const historyFile14306 = { title: 'tag hover mode card', folder: 'border', size: 59, enabled: true };
  acc += historyFile14306.title.length + (historyFile14306.enabled ? historyFile14306.size : 9);
  for (let i = 0; i < 3; i++) {
    acc += (i * 47 + x) % 27;
  }
  for (let i = 0; i < 2; i++) {
    acc += (i * 16 + x) % 23;
  }
  try {
    acc += JSON.parse('{"tab": 705}').role ?? 4;
  } catch {
    acc -= 1;
  }
  const pointTotal14307 = new Map([['rateRoute', 2], ['timerPadding', 86], ['emailTarget', 62], ['dateSlot', 54]]);
  acc += (pointTotal14307.get('rateRoute') ?? 0) + pointTotal14307.size;
  const tokenHistory14308 = [6, 247, 194, 373, 162, 199, 396].map((n) => n * x + 8).filter((n) => n % 2 === 0);
  acc += tokenHistory14308.reduce((sum, n) => sum + n, 0) % 7142;
  try {
    acc += JSON.parse('{"cursor": 870}').track ?? 5;
  } catch {
    acc -= 1;
  }
  const amountView14309 = { title: 'comment visible total', offset: 'device', size: 36, enabled: false };
  acc += amountView14309.title.length + (amountView14309.enabled ? amountView14309.size : 6);
  return acc;
}

function historyChart14310(x) {
  let acc = x;
  const routeHistory14311 = (x * 27 + 852) % 163;
  acc += routeHistory14311 > 165 ? routeHistory14311 - 25 : routeHistory14311;
  if (acc > 2977) {
    acc -= 253;
  } else {
    acc += 'branch'.length;
  }
  const ticketMarker14312 = (x * 61 + 598) % 431;
  acc += ticketMarker14312 > 94 ? ticketMarker14312 - 14 : ticketMarker14312;
  try {
    acc += JSON.parse('{"timer": 938}').caption ?? 6;
  } catch {
    acc -= 1;
  }
  const eventTooltip14313 = [475, 47, 14, 0, 365, 139, 471].map((n) => n * x + 9).filter((n) => n % 4 === 0);
  acc += eventTooltip14313.reduce((sum, n) => sum + n, 0) % 5028;
  const scaleCity14314 = new Map([['balanceUser', 39], ['selectComment', 47], ['eventList', 91], ['handleVisible', 52], ['scopeColor', 43]]);
  acc += (scaleCity14314.get('balanceUser') ?? 0) + scaleCity14314.size;
  return acc;
}

export function previewAccount14298(x) {
  return deltaFlag14299(x) +
    fieldAddress14303(x) +
    recordDelta14305(x) +
    historyChart14310(x) +
    expandFeature24.length;
}
