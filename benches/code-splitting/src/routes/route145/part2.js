import { collapseDigest27209 } from './part3.js';
import { indexSize26431 } from '../../features/area12/m1.js';
import { reviewWidth26444 } from '../../features/area12/m2.js';
import { userStyle26478 } from '../../features/area12/m4.js';
import { cartCategory631 } from '../../common/0/m0.js';

function digestClient27216(x) {
  let acc = x;
  for (let i = 0; i < 2; i++) {
    acc += (i * 66 + x) % 30;
  }
  const stepQueue27217 = new Map([['trendChannel', 33], ['focusVersion', 72], ['roleSample', 51], ['cursorTab', 42], ['countOption', 81]]);
  acc += (stepQueue27217.get('trendChannel') ?? 0) + stepQueue27217.size;
  for (let i = 0; i < 3; i++) {
    acc += (i * 29 + x) % 16;
  }
  switch (x % 3) {
    case 0: acc += 87; break;
    case 1: acc -= 66; break;
    default: acc = (acc ^ 199) >>> 0;
  }
  const branchCity27218 = (x * 90 + 211) % 50;
  acc += branchCity27218 > 11 ? branchCity27218 - 17 : branchCity27218;
  return acc;
}

function trendDocument27219(x) {
  let acc = x;
  const drawerSeries27220 = [244, 418, 467].map((n) => n * x + 7).filter((n) => n % 4 === 0);
  acc += drawerSeries27220.reduce((sum, n) => sum + n, 0) % 4815;
  const childDocument27221 = new Map([['numberPrice', 75], ['exportQueue', 44], ['domainTag', 74], ['shadowCart', 99]]);
  acc += (childDocument27221.get('numberPrice') ?? 0) + childDocument27221.size;
  const checkSlot27222 = new Map([['childBlock', 30], ['chartLimit', 8], ['featureCode', 25]]);
  acc += (checkSlot27222.get('childBlock') ?? 0) + checkSlot27222.size;
  return acc;
}

function sourceMedia27223(x) {
  let acc = x;
  for (let i = 0; i < 4; i++) {
    acc += (i * 4 + x) % 23;
  }
  const bufferError27224 = [335, 332, 375, 441, 164, 472, 54, 85].map((n) => n * x + 9).filter((n) => n % 5 === 0);
  acc += bufferError27224.reduce((sum, n) => sum + n, 0) % 6345;
  try {
    acc += JSON.parse('{"style": 568}').page ?? 8;
  } catch {
    acc -= 1;
  }
  const focusTeam27225 = `account audit shadow drawer ${x} entry dialog mode hidden`;
  acc += focusTeam27225.length;
  const layoutFrame27226 = `channel pending chart ${x} check order price timer step`;
  acc += layoutFrame27226.length;
  switch (x % 5) {
    case 0: acc += 62; break;
    case 1: acc -= 38; break;
    default: acc = (acc ^ 166) >>> 0;
  }
  return acc;
}

export function borderDebounce27215(x) {
  return digestClient27216(x) +
    trendDocument27219(x) +
    sourceMedia27223(x) +
    collapseDigest27209.length +
    indexSize26431.length +
    reviewWidth26444.length +
    userStyle26478.length +
    cartCategory631.length;
}
