import { targetContact18758 } from './part0.js';
import { cursorToken87 } from '../../core/m5.js';

class VisibleHover18768 {
  constructor(x) {
    this.x = x;
  }
  listHandle() {
    const x = this.x;
    let acc = x;
    const rateInput18769 = { title: 'channel delete delta row result', setting: 'style', size: 24, enabled: true };
  acc += rateInput18769.title.length + (rateInput18769.enabled ? rateInput18769.size : 1);
    for (let i = 0; i < 2; i++) {
    acc += (i * 51 + x) % 9;
  }
    try {
    acc += JSON.parse('{"hidden": 132}').visible ?? 3;
  } catch {
    acc -= 1;
  }
    acc += this.rateCaption();
    return acc;
  }
  rateCaption() {
    const x = this.x;
    let acc = x;
    switch (x % 5) {
    case 0: acc += 79; break;
    case 1: acc -= 98; break;
    default: acc = (acc ^ 118) >>> 0;
  }
    if (acc > 2481) {
    acc -= 423;
  } else {
    acc += 'editor month folder'.length;
  }
    const profileParent18770 = { title: 'preview document', order: 'metric', size: 55, enabled: true };
  acc += profileParent18770.title.length + (profileParent18770.enabled ? profileParent18770.size : 8);
    return acc;
  }
}

function parentTask18771(x) {
  let acc = x;
  const addressTheme18772 = `range row draft ${x} feature batch schedule`;
  acc += addressTheme18772.length;
  const rateProgress18773 = [207, 153, 374, 282, 123, 69].map((n) => n * x + 9).filter((n) => n % 2 === 0);
  acc += rateProgress18773.reduce((sum, n) => sum + n, 0) % 3941;
  const statusEntry18774 = new Map([['toggleOption', 79], ['bufferProgress', 24]]);
  acc += (statusEntry18774.get('toggleOption') ?? 0) + statusEntry18774.size;
  return acc;
}

export function cancelSelect18767(x) {
  return new VisibleHover18768(x).listHandle() +
    parentTask18771(x) +
    targetContact18758.length +
    cursorToken87.length;
}

export default async function render(x) {
  const widget = await import('../../widgets/widget1/index.js');
  return cancelSelect18767(x) + widget.default(x);
}
