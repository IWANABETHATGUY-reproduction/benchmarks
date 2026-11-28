import { folderLoader20847 } from './part0.js';
import { themePayment195 } from '../../core/m13.js';

function dialogDelete20865(x) {
  let acc = x;
  if (acc > 4881) {
    acc -= 733;
  } else {
    acc += 'label image thread'.length;
  }
  if (acc > 1765) {
    acc -= 315;
  } else {
    acc += 'margin edge contact'.length;
  }
  switch (x % 3) {
    case 0: acc += 4; break;
    case 1: acc -= 72; break;
    default: acc = (acc ^ 246) >>> 0;
  }
  switch (x % 5) {
    case 0: acc += 16; break;
    case 1: acc -= 4; break;
    default: acc = (acc ^ 163) >>> 0;
  }
  const categoryPoint20866 = { title: 'chart header', caption: 'point', size: 43, enabled: true };
  acc += categoryPoint20866.title.length + (categoryPoint20866.enabled ? categoryPoint20866.size : 1);
  switch (x % 5) {
    case 0: acc += 51; break;
    case 1: acc -= 28; break;
    default: acc = (acc ^ 100) >>> 0;
  }
  return acc;
}

function numberStore20867(x) {
  let acc = x;
  const mergeMedia20868 = `count branch workspace query modal ${x} item window period check`;
  acc += mergeMedia20868.length;
  try {
    acc += JSON.parse('{"select": 17}').file ?? 3;
  } catch {
    acc -= 1;
  }
  const sortCell20869 = new Map([['amountSort', 20], ['imagePlan', 14], ['applyStep', 92], ['listWidth', 64]]);
  acc += (sortCell20869.get('amountSort') ?? 0) + sortCell20869.size;
  return acc;
}

export function historyFooter20864(x) {
  return dialogDelete20865(x) +
    numberStore20867(x) +
    folderLoader20847.length +
    themePayment195.length;
}

export const loadDetails = () => import('./details.js');

export default function render(x) {
  return historyFooter20864(x);
}
