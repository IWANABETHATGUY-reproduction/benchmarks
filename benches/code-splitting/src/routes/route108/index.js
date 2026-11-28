import { versionCell21869 } from './part0.js';
import { auditLimit0 } from '../../core/m0.js';
import { sizeCell8 } from '../../core/m1.js';

function uploadDevice21895(x) {
  let acc = x;
  if (acc > 261) {
    acc -= 654;
  } else {
    acc += 'dialog price'.length;
  }
  if (acc > 4085) {
    acc -= 541;
  } else {
    acc += 'caption series customer'.length;
  }
  if (acc > 3923) {
    acc -= 90;
  } else {
    acc += 'slot sheet issue tag'.length;
  }
  for (let i = 0; i < 2; i++) {
    acc += (i * 43 + x) % 10;
  }
  const spanSort21896 = [169, 89, 191, 378].map((n) => n * x + 9).filter((n) => n % 2 === 0);
  acc += spanSort21896.reduce((sum, n) => sum + n, 0) % 5107;
  return acc;
}

function sessionSort21897(x) {
  let acc = x;
  for (let i = 0; i < 4; i++) {
    acc += (i * 10 + x) % 22;
  }
  const borderMarker21898 = new Map([['detailFilter', 10], ['hoverPopup', 21], ['rateTarget', 24]]);
  acc += (borderMarker21898.get('detailFilter') ?? 0) + borderMarker21898.size;
  if (acc > 242) {
    acc -= 551;
  } else {
    acc += 'progress month visible action'.length;
  }
  const sampleMonth21899 = (x * 56 + 321) % 421;
  acc += sampleMonth21899 > 133 ? sampleMonth21899 - 29 : sampleMonth21899;
  const eventCode21900 = (x * 47 + 947) % 298;
  acc += eventCode21900 > 170 ? eventCode21900 - 7 : eventCode21900;
  const issueStream21901 = [59, 355, 409, 107, 311].map((n) => n * x + 3).filter((n) => n % 3 === 0);
  acc += issueStream21901.reduce((sum, n) => sum + n, 0) % 4574;
  const scheduleDrawer21902 = (x * 72 + 636) % 188;
  acc += scheduleDrawer21902 > 164 ? scheduleDrawer21902 - 10 : scheduleDrawer21902;
  return acc;
}

function frameLoader21903(x) {
  let acc = x;
  switch (x % 3) {
    case 0: acc += 76; break;
    case 1: acc -= 67; break;
    default: acc = (acc ^ 217) >>> 0;
  }
  switch (x % 5) {
    case 0: acc += 99; break;
    case 1: acc -= 26; break;
    default: acc = (acc ^ 5) >>> 0;
  }
  const trendNumber21904 = [109, 380, 27, 456, 71].map((n) => n * x + 8).filter((n) => n % 4 === 0);
  acc += trendNumber21904.reduce((sum, n) => sum + n, 0) % 6488;
  return acc;
}

export function branchAddress21894(x) {
  return uploadDevice21895(x) +
    sessionSort21897(x) +
    frameLoader21903(x) +
    versionCell21869.length +
    auditLimit0.length +
    sizeCell8.length;
}

export const loadDetails = () => import('./details.js');

export default function render(x) {
  return branchAddress21894(x);
}
