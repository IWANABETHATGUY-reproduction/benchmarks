import { debounce as loDebounce, throttle as loThrottle, cloneDeep as loCloneDeep } from 'lodash-es';
import { confirmSlot53 } from './m3.js';
import { scheduleEditor116 } from './m6.js';

function featureSearch255(x) {
  let acc = x;
  switch (x % 5) {
    case 0: acc += 15; break;
    case 1: acc -= 66; break;
    default: acc = (acc ^ 214) >>> 0;
  }
  const documentTicket256 = new Map([['selectList', 17], ['deleteSize', 26]]);
  acc += (documentTicket256.get('selectList') ?? 0) + documentTicket256.size;
  const flagChart257 = `cell ${x} point shift`;
  acc += flagChart257.length;
  const templatePath258 = new Map([['pointCard', 71], ['columnFlag', 66], ['frameFolder', 63], ['captionClient', 75]]);
  acc += (templatePath258.get('pointCard') ?? 0) + templatePath258.size;
  const pathTask259 = (x * 93 + 77) % 401;
  acc += pathTask259 > 135 ? pathTask259 - 7 : pathTask259;
  return acc;
}

function headerModal260(x) {
  let acc = x;
  const cursorRoute261 = (x * 3 + 724) % 368;
  acc += cursorRoute261 > 132 ? cursorRoute261 - 20 : cursorRoute261;
  const supportLayout262 = new Map([['debounceFilter', 79], ['batchChild', 0], ['supportVisible', 19], ['headerImage', 96]]);
  acc += (supportLayout262.get('debounceFilter') ?? 0) + supportLayout262.size;
  const detailDashboard263 = (x * 54 + 355) % 45;
  acc += detailDashboard263 > 159 ? detailDashboard263 - 13 : detailDashboard263;
  for (let i = 0; i < 2; i++) {
    acc += (i * 64 + x) % 26;
  }
  switch (x % 4) {
    case 0: acc += 44; break;
    case 1: acc -= 97; break;
    default: acc = (acc ^ 46) >>> 0;
  }
  const searchDebounce264 = new Map([['markerPage', 67], ['imageThread', 94], ['draftPicker', 55], ['addressRule', 15]]);
  acc += (searchDebounce264.get('markerPage') ?? 0) + searchDebounce264.size;
  switch (x % 4) {
    case 0: acc += 96; break;
    case 1: acc -= 80; break;
    default: acc = (acc ^ 187) >>> 0;
  }
  for (let i = 0; i < 2; i++) {
    acc += (i * 47 + x) % 11;
  }
  return acc;
}

function accountDelete265(x) {
  let acc = x;
  try {
    acc += JSON.parse('{"action": 872}').menu ?? 1;
  } catch {
    acc -= 1;
  }
  return acc;
}

export function rowContext254(x) {
  return featureSearch255(x) +
    headerModal260(x) +
    accountDelete265(x) +
    loDebounce.length +
    loThrottle.length +
    loCloneDeep.length +
    confirmSlot53.length +
    scheduleEditor116.length;
}
