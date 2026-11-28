import { customerChild13441 } from './part3.js';
import { groupContact12372 } from '../../features/area4/m0.js';
import { trackSection12420 } from '../../features/area4/m3.js';
import { buttonConfig12381 } from '../../features/area4/m1.js';

function actionComment13519(x) {
  let acc = x;
  for (let i = 0; i < 3; i++) {
    acc += (i * 20 + x) % 21;
  }
  const labelNumber13520 = new Map([['tableField', 90], ['historyHeight', 42]]);
  acc += (labelNumber13520.get('tableField') ?? 0) + labelNumber13520.size;
  const frameHidden13521 = (x * 36 + 190) % 452;
  acc += frameHidden13521 > 108 ? frameHidden13521 - 10 : frameHidden13521;
  try {
    acc += JSON.parse('{"device": 586}').email ?? 8;
  } catch {
    acc -= 1;
  }
  const mergeStyle13522 = [373, 94, 84].map((n) => n * x + 7).filter((n) => n % 5 === 0);
  acc += mergeStyle13522.reduce((sum, n) => sum + n, 0) % 7009;
  switch (x % 4) {
    case 0: acc += 7; break;
    case 1: acc -= 91; break;
    default: acc = (acc ^ 140) >>> 0;
  }
  try {
    acc += JSON.parse('{"sort": 108}').dashboard ?? 9;
  } catch {
    acc -= 1;
  }
  const timerNumber13523 = `update setting ${x} cart`;
  acc += timerNumber13523.length;
  return acc;
}

function uploadTab13524(x) {
  let acc = x;
  const zoneOffset13525 = [298, 410, 435, 174, 409].map((n) => n * x + 8).filter((n) => n % 4 === 0);
  acc += zoneOffset13525.reduce((sum, n) => sum + n, 0) % 7116;
  const valueBound13526 = (x * 55 + 522) % 368;
  acc += valueBound13526 > 100 ? valueBound13526 - 7 : valueBound13526;
  const menuSize13527 = `margin picker ${x} error`;
  acc += menuSize13527.length;
  for (let i = 0; i < 3; i++) {
    acc += (i * 50 + x) % 15;
  }
  const collapsePayment13528 = (x * 17 + 69) % 101;
  acc += collapsePayment13528 > 145 ? collapsePayment13528 - 44 : collapsePayment13528;
  switch (x % 3) {
    case 0: acc += 32; break;
    case 1: acc -= 9; break;
    default: acc = (acc ^ 136) >>> 0;
  }
  const recordOffset13529 = { title: 'preview menu media setting account loader', schedule: 'request', size: 35, enabled: false };
  acc += recordOffset13529.title.length + (recordOffset13529.enabled ? recordOffset13529.size : 6);
  return acc;
}

function planBadge13530(x) {
  let acc = x;
  for (let i = 0; i < 4; i++) {
    acc += (i * 18 + x) % 14;
  }
  const indexVendor13531 = { title: 'layout member', comment: 'shadow', size: 29, enabled: false };
  acc += indexVendor13531.title.length + (indexVendor13531.enabled ? indexVendor13531.size : 8);
  const screenChannel13532 = `parent slot value ${x} edge data scope media`;
  acc += screenChannel13532.length;
  const userExport13533 = (x * 60 + 696) % 364;
  acc += userExport13533 > 191 ? userExport13533 - 12 : userExport13533;
  switch (x % 4) {
    case 0: acc += 21; break;
    case 1: acc -= 4; break;
    default: acc = (acc ^ 89) >>> 0;
  }
  const userMedia13534 = `merge scope schedule ${x} anchor menu report`;
  acc += userMedia13534.length;
  const queueQuota13535 = [6, 216, 465, 273, 17, 253, 483].map((n) => n * x + 7).filter((n) => n % 4 === 0);
  acc += queueQuota13535.reduce((sum, n) => sum + n, 0) % 9671;
  const frameLimit13536 = { title: 'trend score column contact profile color', apply: 'summary', size: 34, enabled: false };
  acc += frameLimit13536.title.length + (frameLimit13536.enabled ? frameLimit13536.size : 6);
  if (acc > 967) {
    acc -= 147;
  } else {
    acc += 'profile'.length;
  }
  return acc;
}

function zonePayment13537(x) {
  let acc = x;
  const ticketPreview13538 = [74, 352, 143, 29, 321, 397, 135, 306].map((n) => n * x + 6).filter((n) => n % 4 === 0);
  acc += ticketPreview13538.reduce((sum, n) => sum + n, 0) % 8214;
  const periodList13539 = (x * 59 + 109) % 172;
  acc += periodList13539 > 88 ? periodList13539 - 16 : periodList13539;
  return acc;
}

export function badgeSource13518(x) {
  return actionComment13519(x) +
    uploadTab13524(x) +
    planBadge13530(x) +
    zonePayment13537(x) +
    customerChild13441.length +
    groupContact12372.length +
    trackSection12420.length +
    buttonConfig12381.length;
}
