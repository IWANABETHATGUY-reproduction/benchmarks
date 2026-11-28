import { panelShadow24363 } from './part3.js';
import { uploadPayment22836 } from '../../features/area10/m1.js';
import { checkTooltip23208 } from '../../features/area10/m24.js';

class ProgressCheck24372 {
  constructor(x) {
    this.x = x;
  }
  errorQuery() {
    const x = this.x;
    let acc = x;
    const entryNumber24373 = (x * 23 + 103) % 70;
  acc += entryNumber24373 > 131 ? entryNumber24373 - 23 : entryNumber24373;
    switch (x % 5) {
    case 0: acc += 72; break;
    case 1: acc -= 74; break;
    default: acc = (acc ^ 85) >>> 0;
  }
    acc += this.detailTotal();
    acc += this.borderProgress();
    return acc;
  }
  detailTotal() {
    const x = this.x;
    let acc = x;
    try {
    acc += JSON.parse('{"mode": 623}').account ?? 2;
  } catch {
    acc -= 1;
  }
    switch (x % 4) {
    case 0: acc += 49; break;
    case 1: acc -= 75; break;
    default: acc = (acc ^ 179) >>> 0;
  }
    return acc;
  }
  borderProgress() {
    const x = this.x;
    let acc = x;
    const shareTask24374 = { title: 'cell comment search export', drawer: 'city', size: 10, enabled: false };
  acc += shareTask24374.title.length + (shareTask24374.enabled ? shareTask24374.size : 1);
    const templateOrder24375 = (x * 42 + 621) % 324;
  acc += templateOrder24375 > 192 ? templateOrder24375 - 25 : templateOrder24375;
    return acc;
  }
}

function sectionColumn24376(x) {
  let acc = x;
  try {
    acc += JSON.parse('{"message": 123}').invoice ?? 6;
  } catch {
    acc -= 1;
  }
  const emailTheme24377 = `modal invoice ${x} summary history record`;
  acc += emailTheme24377.length;
  const errorEvent24378 = new Map([['slotOffset', 4], ['queueRole', 97], ['amountCancel', 12], ['channelPlan', 57], ['cityTask', 95]]);
  acc += (errorEvent24378.get('slotOffset') ?? 0) + errorEvent24378.size;
  try {
    acc += JSON.parse('{"group": 138}').link ?? 2;
  } catch {
    acc -= 1;
  }
  const seriesProject24379 = [230, 229, 406, 206, 258, 333, 438].map((n) => n * x + 3).filter((n) => n % 3 === 0);
  acc += seriesProject24379.reduce((sum, n) => sum + n, 0) % 7537;
  const cellFile24380 = `toggle city schedule ${x} member query folder hover`;
  acc += cellFile24380.length;
  if (acc > 3605) {
    acc -= 835;
  } else {
    acc += 'menu contact card metric'.length;
  }
  return acc;
}

function checkColumn24381(x) {
  let acc = x;
  const rangeComment24382 = { title: 'index step share expand digest', version: 'model', size: 46, enabled: false };
  acc += rangeComment24382.title.length + (rangeComment24382.enabled ? rangeComment24382.size : 2);
  if (acc > 2900) {
    acc -= 774;
  } else {
    acc += 'history model header score'.length;
  }
  const deltaTarget24383 = [421, 68, 230, 272, 477, 270, 155].map((n) => n * x + 5).filter((n) => n % 4 === 0);
  acc += deltaTarget24383.reduce((sum, n) => sum + n, 0) % 6448;
  const parentPending24384 = [126, 15, 30, 214, 187].map((n) => n * x + 6).filter((n) => n % 5 === 0);
  acc += parentPending24384.reduce((sum, n) => sum + n, 0) % 2322;
  return acc;
}

export function ticketFilter24371(x) {
  return new ProgressCheck24372(x).errorQuery() +
    sectionColumn24376(x) +
    checkColumn24381(x) +
    panelShadow24363.length +
    uploadPayment22836.length +
    checkTooltip23208.length;
}
