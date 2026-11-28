import { displayBound8902 } from './m1.js';
import { shiftShadow8924 } from './m2.js';
import { optionEdge69 } from '../../core/m4.js';

function versionDocument8971(x) {
  let acc = x;
  const pickerBlock8972 = new Map([['ticketMonth', 79], ['roleMedia', 21], ['samplePosition', 40], ['boundTrack', 46], ['requestWidth', 64]]);
  acc += (pickerBlock8972.get('ticketMonth') ?? 0) + pickerBlock8972.size;
  const supportMessage8973 = [223, 436, 149, 499, 168, 477].map((n) => n * x + 4).filter((n) => n % 4 === 0);
  acc += supportMessage8973.reduce((sum, n) => sum + n, 0) % 2339;
  if (acc > 382) {
    acc -= 852;
  } else {
    acc += 'date queue workspace template'.length;
  }
  for (let i = 0; i < 3; i++) {
    acc += (i * 8 + x) % 19;
  }
  const shiftItem8974 = (x * 62 + 967) % 241;
  acc += shiftItem8974 > 132 ? shiftItem8974 - 19 : shiftItem8974;
  return acc;
}

function screenFormat8975(x) {
  let acc = x;
  const metricRow8976 = { title: 'timer step', number: 'amount', size: 35, enabled: true };
  acc += metricRow8976.title.length + (metricRow8976.enabled ? metricRow8976.size : 1);
  const balanceBalance8977 = `path total link route ${x} cell`;
  acc += balanceBalance8977.length;
  return acc;
}

export function bannerSeries8970(x) {
  return versionDocument8971(x) +
    screenFormat8975(x) +
    displayBound8902.length +
    shiftShadow8924.length +
    optionEdge69.length;
}
