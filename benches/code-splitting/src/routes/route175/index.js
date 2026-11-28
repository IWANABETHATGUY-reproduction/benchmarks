import { itemImage31259 } from './part0.js';
import { sizeCell8 } from '../../core/m1.js';
import { expandFeature24 } from '../../core/m2.js';

class ColorAccount31279 {
  constructor(x) {
    this.x = x;
  }
  sortPreview() {
    const x = this.x;
    let acc = x;
    switch (x % 3) {
    case 0: acc += 28; break;
    case 1: acc -= 58; break;
    default: acc = (acc ^ 117) >>> 0;
  }
    const digestPolicy31280 = { title: 'task table', entry: 'audit', size: 62, enabled: true };
  acc += digestPolicy31280.title.length + (digestPolicy31280.enabled ? digestPolicy31280.size : 3);
    switch (x % 4) {
    case 0: acc += 56; break;
    case 1: acc -= 19; break;
    default: acc = (acc ^ 239) >>> 0;
  }
    if (acc > 1492) {
    acc -= 537;
  } else {
    acc += 'policy issue request query'.length;
  }
    const folderHandle31281 = new Map([['clusterDelete', 94], ['batchWidth', 14]]);
  acc += (folderHandle31281.get('clusterDelete') ?? 0) + folderHandle31281.size;
    const tokenHandle31282 = new Map([['pixelMessage', 34], ['quotaWidth', 88], ['sourceAudit', 49], ['memberPosition', 94], ['cursorCaption', 52]]);
  acc += (tokenHandle31282.get('pixelMessage') ?? 0) + tokenHandle31282.size;
    return acc;
  }
}

export function actionSpan31278(x) {
  return new ColorAccount31279(x).sortPreview() +
    itemImage31259.length +
    sizeCell8.length +
    expandFeature24.length;
}

export default async function render(x) {
  const widget = await import('../../widgets/widget2/index.js');
  return actionSpan31278(x) + widget.default(x);
}
