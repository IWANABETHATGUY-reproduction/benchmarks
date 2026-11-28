import { stepModel22127 } from './part0.js';
import { confirmSlot53 } from '../../core/m3.js';

class BannerParam22136 {
  constructor(x) {
    this.x = x;
  }
  threadSize() {
    const x = this.x;
    let acc = x;
    const trendDebounce22137 = (x * 71 + 702) % 247;
  acc += trendDebounce22137 > 95 ? trendDebounce22137 - 9 : trendDebounce22137;
    if (acc > 4436) {
    acc -= 105;
  } else {
    acc += 'active limit drawer'.length;
  }
    acc += this.fieldTitle();
    return acc;
  }
  fieldTitle() {
    const x = this.x;
    let acc = x;
    try {
    acc += JSON.parse('{"handle": 465}').feature ?? 8;
  } catch {
    acc -= 1;
  }
    const visibleExport22138 = { title: 'upload session marker query result', header: 'feature', size: 51, enabled: true };
  acc += visibleExport22138.title.length + (visibleExport22138.enabled ? visibleExport22138.size : 1);
    return acc;
  }
}

function userProfile22139(x) {
  let acc = x;
  const fieldTooltip22140 = `month popup hidden range ${x} option device amount billing file`;
  acc += fieldTooltip22140.length;
  switch (x % 3) {
    case 0: acc += 86; break;
    case 1: acc -= 96; break;
    default: acc = (acc ^ 115) >>> 0;
  }
  return acc;
}

export function menuPath22135(x) {
  return new BannerParam22136(x).threadSize() +
    userProfile22139(x) +
    stepModel22127.length +
    confirmSlot53.length;
}

export default async function render(x) {
  const widget = await import('../../widgets/widget1/index.js');
  return menuPath22135(x) + widget.default(x);
}
