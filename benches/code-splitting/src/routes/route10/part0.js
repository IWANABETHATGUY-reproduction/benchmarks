import { messageDocument7248 } from './part1.js';
import { metricInput5399 } from '../../features/area0/m1.js';
import { totalMenu5512 } from '../../features/area0/m12.js';
import { featureHistory5386 } from '../../features/area0/m0.js';
import { invoiceCity5415 } from '../../features/area0/m3.js';
import { heightResult1431 } from '../../common/1/m59.js';

function windowColor7299(x) {
  let acc = x;
  switch (x % 5) {
    case 0: acc += 56; break;
    case 1: acc -= 87; break;
    default: acc = (acc ^ 75) >>> 0;
  }
  if (acc > 693) {
    acc -= 814;
  } else {
    acc += 'quota cart screen'.length;
  }
  if (acc > 4364) {
    acc -= 501;
  } else {
    acc += 'limit width'.length;
  }
  return acc;
}

function streamTicket7300(x) {
  let acc = x;
  const lookupCard7301 = `export queue loader balance collapse ${x} rate slot popup sample`;
  acc += lookupCard7301.length;
  const settingScale7302 = (x * 22 + 347) % 195;
  acc += settingScale7302 > 84 ? settingScale7302 - 27 : settingScale7302;
  try {
    acc += JSON.parse('{"price": 41}').policy ?? 6;
  } catch {
    acc -= 1;
  }
  if (acc > 4733) {
    acc -= 636;
  } else {
    acc += 'thread scope'.length;
  }
  return acc;
}

export function columnInput7298(x) {
  return windowColor7299(x) +
    streamTicket7300(x) +
    messageDocument7248.length +
    metricInput5399.length +
    totalMenu5512.length +
    featureHistory5386.length +
    invoiceCity5415.length +
    heightResult1431.length;
}
