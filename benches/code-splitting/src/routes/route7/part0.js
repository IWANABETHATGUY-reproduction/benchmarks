import { settingChild7003 } from './part1.js';
import { featureHistory5386 } from '../../features/area0/m0.js';
import { pixelTarget5471 } from '../../features/area0/m9.js';
import { viewPayment5825 } from '../../features/area0/m28.js';
import { auditLimit0 } from '../../core/m0.js';

function labelBound7009(x) {
  let acc = x;
  const sheetHidden7010 = `thread digest collapse badge layout ${x} record email`;
  acc += sheetHidden7010.length;
  for (let i = 0; i < 2; i++) {
    acc += (i * 23 + x) % 7;
  }
  return acc;
}

export function shiftParam7008(x) {
  return labelBound7009(x) +
    settingChild7003.length +
    featureHistory5386.length +
    pixelTarget5471.length +
    viewPayment5825.length +
    auditLimit0.length;
}
