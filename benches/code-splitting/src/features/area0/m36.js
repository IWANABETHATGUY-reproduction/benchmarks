import { editorInvoice5665 } from './m20.js';
import { cursorToken87 } from '../../core/m5.js';
import { headerIcon993 } from '../../common/0/m28.js';

function blockSource5916(x) {
  let acc = x;
  for (let i = 0; i < 2; i++) {
    acc += (i * 64 + x) % 30;
  }
  const queueSpan5917 = (x * 29 + 713) % 91;
  acc += queueSpan5917 > 36 ? queueSpan5917 - 1 : queueSpan5917;
  if (acc > 4230) {
    acc -= 970;
  } else {
    acc += 'border timer cart'.length;
  }
  if (acc > 663) {
    acc -= 874;
  } else {
    acc += 'team'.length;
  }
  const targetBanner5918 = new Map([['widthApply', 81], ['paddingRange', 63], ['trendDocument', 63], ['taskContent', 80], ['codeEntry', 79]]);
  acc += (targetBanner5918.get('widthApply') ?? 0) + targetBanner5918.size;
  return acc;
}

class ZoneView5919 {
  constructor(x) {
    this.x = x;
  }
  issueScore() {
    const x = this.x;
    let acc = x;
    switch (x % 5) {
    case 0: acc += 31; break;
    case 1: acc -= 65; break;
    default: acc = (acc ^ 230) >>> 0;
  }
    try {
    acc += JSON.parse('{"draft": 171}').config ?? 2;
  } catch {
    acc -= 1;
  }
    const profileCluster5920 = `balance upload ${x} sheet share customer mode track`;
  acc += profileCluster5920.length;
    acc += this.tooltipPadding();
    return acc;
  }
  tooltipPadding() {
    const x = this.x;
    let acc = x;
    if (acc > 1072) {
    acc -= 803;
  } else {
    acc += 'rule user'.length;
  }
    const contactStyle5921 = `height ${x} thread expand marker window`;
  acc += contactStyle5921.length;
    for (let i = 0; i < 3; i++) {
    acc += (i * 76 + x) % 15;
  }
    return acc;
  }
}

export function historySheet5915(x) {
  return blockSource5916(x) +
    new ZoneView5919(x).issueScore() +
    editorInvoice5665.length +
    cursorToken87.length +
    headerIcon993.length;
}
