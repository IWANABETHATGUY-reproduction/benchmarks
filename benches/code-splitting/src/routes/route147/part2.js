import { requestImage27510 } from './part3.js';
import { indexSize26431 } from '../../features/area12/m1.js';
import { headerQuery26418 } from '../../features/area12/m0.js';

function featurePlan27523(x) {
  let acc = x;
  if (acc > 4423) {
    acc -= 591;
  } else {
    acc += 'item'.length;
  }
  for (let i = 0; i < 3; i++) {
    acc += (i * 10 + x) % 17;
  }
  const columnError27524 = (x * 10 + 920) % 493;
  acc += columnError27524 > 143 ? columnError27524 - 45 : columnError27524;
  switch (x % 5) {
    case 0: acc += 81; break;
    case 1: acc -= 73; break;
    default: acc = (acc ^ 130) >>> 0;
  }
  if (acc > 3223) {
    acc -= 331;
  } else {
    acc += 'view marker'.length;
  }
  const trendAddress27525 = (x * 80 + 196) % 230;
  acc += trendAddress27525 > 30 ? trendAddress27525 - 39 : trendAddress27525;
  try {
    acc += JSON.parse('{"profile": 746}').row ?? 3;
  } catch {
    acc -= 1;
  }
  switch (x % 5) {
    case 0: acc += 25; break;
    case 1: acc -= 57; break;
    default: acc = (acc ^ 238) >>> 0;
  }
  const blockData27526 = new Map([['deleteToken', 67], ['tokenFocus', 41], ['offsetChild', 59]]);
  acc += (blockData27526.get('deleteToken') ?? 0) + blockData27526.size;
  return acc;
}

function userToken27527(x) {
  let acc = x;
  for (let i = 0; i < 4; i++) {
    acc += (i * 16 + x) % 10;
  }
  for (let i = 0; i < 3; i++) {
    acc += (i * 76 + x) % 14;
  }
  const errorMember27528 = (x * 18 + 188) % 411;
  acc += errorMember27528 > 72 ? errorMember27528 - 22 : errorMember27528;
  switch (x % 3) {
    case 0: acc += 6; break;
    case 1: acc -= 73; break;
    default: acc = (acc ^ 152) >>> 0;
  }
  const dialogShift27529 = (x * 82 + 291) % 447;
  acc += dialogShift27529 > 181 ? dialogShift27529 - 11 : dialogShift27529;
  const sizeButton27530 = new Map([['positionEditor', 35], ['taskBorder', 20], ['quotaSummary', 0], ['entryHover', 28], ['dateDelta', 3]]);
  acc += (sizeButton27530.get('positionEditor') ?? 0) + sizeButton27530.size;
  return acc;
}

export function noticeAsset27522(x) {
  return featurePlan27523(x) +
    userToken27527(x) +
    requestImage27510.length +
    indexSize26431.length +
    headerQuery26418.length;
}
