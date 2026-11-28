import { markerRule24447 } from './part2.js';
import { domainQueue23244 } from '../../features/area10/m27.js';
import { uploadPayment22836 } from '../../features/area10/m1.js';
import { ticketSort22913 } from '../../features/area10/m6.js';
import { screenAnchor645 } from '../../common/0/m2.js';

function cityApply24458(x) {
  let acc = x;
  for (let i = 0; i < 4; i++) {
    acc += (i * 43 + x) % 13;
  }
  for (let i = 0; i < 2; i++) {
    acc += (i * 70 + x) % 9;
  }
  const checkPoint24459 = { title: 'metric range task tab amount', batch: 'height', size: 58, enabled: false };
  acc += checkPoint24459.title.length + (checkPoint24459.enabled ? checkPoint24459.size : 7);
  for (let i = 0; i < 4; i++) {
    acc += (i * 34 + x) % 7;
  }
  try {
    acc += JSON.parse('{"section": 191}').shadow ?? 2;
  } catch {
    acc -= 1;
  }
  const dialogOption24460 = new Map([['filterEvent', 40], ['imageTag', 84], ['cartAudit', 55]]);
  acc += (dialogOption24460.get('filterEvent') ?? 0) + dialogOption24460.size;
  const debounceInvoice24461 = new Map([['rangePeriod', 78], ['progressContent', 83]]);
  acc += (debounceInvoice24461.get('rangePeriod') ?? 0) + debounceInvoice24461.size;
  try {
    acc += JSON.parse('{"member": 411}').check ?? 6;
  } catch {
    acc -= 1;
  }
  return acc;
}

function markerConfirm24462(x) {
  let acc = x;
  const roleCart24463 = [396, 370, 42, 209, 366].map((n) => n * x + 1).filter((n) => n % 2 === 0);
  acc += roleCart24463.reduce((sum, n) => sum + n, 0) % 8762;
  const viewTeam24464 = { title: 'file block padding', position: 'scope', size: 47, enabled: true };
  acc += viewTeam24464.title.length + (viewTeam24464.enabled ? viewTeam24464.size : 1);
  try {
    acc += JSON.parse('{"buffer": 960}').hidden ?? 7;
  } catch {
    acc -= 1;
  }
  return acc;
}

function offsetAsset24465(x) {
  let acc = x;
  if (acc > 219) {
    acc -= 924;
  } else {
    acc += 'format context pixel report'.length;
  }
  switch (x % 4) {
    case 0: acc += 98; break;
    case 1: acc -= 3; break;
    default: acc = (acc ^ 148) >>> 0;
  }
  const documentModel24466 = new Map([['visiblePopup', 26], ['positionBanner', 50]]);
  acc += (documentModel24466.get('visiblePopup') ?? 0) + documentModel24466.size;
  const windowTab24467 = (x * 30 + 222) % 333;
  acc += windowTab24467 > 193 ? windowTab24467 - 8 : windowTab24467;
  const boundFile24468 = [475, 301, 431].map((n) => n * x + 3).filter((n) => n % 2 === 0);
  acc += boundFile24468.reduce((sum, n) => sum + n, 0) % 461;
  for (let i = 0; i < 3; i++) {
    acc += (i * 56 + x) % 9;
  }
  const taskSummary24469 = [23, 176, 125, 159].map((n) => n * x + 6).filter((n) => n % 5 === 0);
  acc += taskSummary24469.reduce((sum, n) => sum + n, 0) % 7303;
  for (let i = 0; i < 4; i++) {
    acc += (i * 47 + x) % 13;
  }
  return acc;
}

function lookupRange24470(x) {
  let acc = x;
  const activeBound24471 = [479, 366, 257].map((n) => n * x + 8).filter((n) => n % 3 === 0);
  acc += activeBound24471.reduce((sum, n) => sum + n, 0) % 8367;
  return acc;
}

export function tokenEntry24457(x) {
  return cityApply24458(x) +
    markerConfirm24462(x) +
    offsetAsset24465(x) +
    lookupRange24470(x) +
    markerRule24447.length +
    domainQueue23244.length +
    uploadPayment22836.length +
    ticketSort22913.length +
    screenAnchor645.length;
}
