import { paddingCluster18827 } from './part0.js';
import { sizeCell8 } from '../../core/m1.js';

function markerTrend18841(x) {
  let acc = x;
  const flagBanner18842 = `request field ${x} region view width`;
  acc += flagBanner18842.length;
  if (acc > 1400) {
    acc -= 509;
  } else {
    acc += 'update'.length;
  }
  switch (x % 5) {
    case 0: acc += 86; break;
    case 1: acc -= 61; break;
    default: acc = (acc ^ 239) >>> 0;
  }
  const buttonMessage18843 = { title: 'message period', cache: 'workspace', size: 5, enabled: false };
  acc += buttonMessage18843.title.length + (buttonMessage18843.enabled ? buttonMessage18843.size : 4);
  const fileFooter18844 = `primary ${x} confirm range offset record detail`;
  acc += fileFooter18844.length;
  for (let i = 0; i < 2; i++) {
    acc += (i * 9 + x) % 18;
  }
  const spanShare18845 = new Map([['visibleLink', 5], ['progressBlock', 17], ['itemDomain', 85], ['marginContext', 75], ['bufferSeries', 46]]);
  acc += (spanShare18845.get('visibleLink') ?? 0) + spanShare18845.size;
  const detailValue18846 = (x * 40 + 300) % 32;
  acc += detailValue18846 > 147 ? detailValue18846 - 16 : detailValue18846;
  try {
    acc += JSON.parse('{"visible": 23}').template ?? 6;
  } catch {
    acc -= 1;
  }
  return acc;
}

class AssetReview18847 {
  constructor(x) {
    this.x = x;
  }
  collapseOption() {
    const x = this.x;
    let acc = x;
    const layoutField18848 = { title: 'pixel child', delete: 'session', size: 56, enabled: true };
  acc += layoutField18848.title.length + (layoutField18848.enabled ? layoutField18848.size : 4);
    acc += this.streamDelta();
    acc += this.modelFlag();
    return acc;
  }
  streamDelta() {
    const x = this.x;
    let acc = x;
    switch (x % 4) {
    case 0: acc += 24; break;
    case 1: acc -= 2; break;
    default: acc = (acc ^ 62) >>> 0;
  }
    return acc;
  }
  modelFlag() {
    const x = this.x;
    let acc = x;
    for (let i = 0; i < 3; i++) {
    acc += (i * 26 + x) % 15;
  }
    return acc;
  }
}

export function targetPage18840(x) {
  return markerTrend18841(x) +
    new AssetReview18847(x).collapseOption() +
    paddingCluster18827.length +
    sizeCell8.length;
}

export default function render(x) {
  return targetPage18840(x);
}
