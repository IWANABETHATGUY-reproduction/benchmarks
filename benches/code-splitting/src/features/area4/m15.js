import { groupContact12372 } from './m0.js';
import { folderAsset587 } from '../../core/m38.js';
import { cartCategory631 } from '../../common/0/m0.js';

class ScreenCategory12613 {
  constructor(x) {
    this.x = x;
  }
  reviewMarker() {
    const x = this.x;
    let acc = x;
    for (let i = 0; i < 2; i++) {
    acc += (i * 66 + x) % 8;
  }
    const cardPrimary12614 = new Map([['paramFocus', 33], ['frameFormat', 15], ['documentSlot', 71]]);
  acc += (cardPrimary12614.get('paramFocus') ?? 0) + cardPrimary12614.size;
    const bufferPeriod12615 = `index ${x} commit border list series color`;
  acc += bufferPeriod12615.length;
    try {
    acc += JSON.parse('{"table": 100}').team ?? 8;
  } catch {
    acc -= 1;
  }
    const memberMessage12616 = { title: 'region source owner search table team', batch: 'cell', size: 22, enabled: false };
  acc += memberMessage12616.title.length + (memberMessage12616.enabled ? memberMessage12616.size : 8);
    switch (x % 5) {
    case 0: acc += 92; break;
    case 1: acc -= 11; break;
    default: acc = (acc ^ 207) >>> 0;
  }
    const digestClient12617 = [221, 118, 38, 12].map((n) => n * x + 8).filter((n) => n % 2 === 0);
  acc += digestClient12617.reduce((sum, n) => sum + n, 0) % 6702;
    return acc;
  }
}

function cityLayout12618(x) {
  let acc = x;
  if (acc > 3545) {
    acc -= 132;
  } else {
    acc += 'hidden'.length;
  }
  try {
    acc += JSON.parse('{"step": 60}').image ?? 3;
  } catch {
    acc -= 1;
  }
  const activeTotal12619 = new Map([['clusterBound', 80], ['targetCard', 11]]);
  acc += (activeTotal12619.get('clusterBound') ?? 0) + activeTotal12619.size;
  for (let i = 0; i < 4; i++) {
    acc += (i * 42 + x) % 9;
  }
  const batchCalendar12620 = { title: 'export cache buffer scale scope document', index: 'sort', size: 48, enabled: true };
  acc += batchCalendar12620.title.length + (batchCalendar12620.enabled ? batchCalendar12620.size : 1);
  return acc;
}

export function entryClose12612(x) {
  return new ScreenCategory12613(x).reviewMarker() +
    cityLayout12618(x) +
    groupContact12372.length +
    folderAsset587.length +
    cartCategory631.length;
}
