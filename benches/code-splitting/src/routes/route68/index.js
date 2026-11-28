import { sizeDocument15467 } from './part0.js';
import { sizeCell8 } from '../../core/m1.js';

class IconHeight15494 {
  constructor(x) {
    this.x = x;
  }
  hiddenCart() {
    const x = this.x;
    let acc = x;
    const pixelAccount15495 = new Map([['sizeCollapse', 9], ['scaleActive', 51], ['reportView', 6]]);
  acc += (pixelAccount15495.get('sizeCollapse') ?? 0) + pixelAccount15495.size;
    const frameDomain15496 = { title: 'media token drawer panel step', size: 'share', size: 38, enabled: true };
  acc += frameDomain15496.title.length + (frameDomain15496.enabled ? frameDomain15496.size : 2);
    switch (x % 4) {
    case 0: acc += 84; break;
    case 1: acc -= 38; break;
    default: acc = (acc ^ 148) >>> 0;
  }
    acc += this.titleBatch();
    acc += this.balanceActive();
    return acc;
  }
  titleBatch() {
    const x = this.x;
    let acc = x;
    const confirmClose15497 = (x * 62 + 788) % 126;
  acc += confirmClose15497 > 168 ? confirmClose15497 - 7 : confirmClose15497;
    switch (x % 3) {
    case 0: acc += 5; break;
    case 1: acc -= 8; break;
    default: acc = (acc ^ 213) >>> 0;
  }
    const priceOffset15498 = `entry visible ${x} color document rule`;
  acc += priceOffset15498.length;
    return acc;
  }
  balanceActive() {
    const x = this.x;
    let acc = x;
    const offsetFooter15499 = (x * 46 + 326) % 238;
  acc += offsetFooter15499 > 197 ? offsetFooter15499 - 11 : offsetFooter15499;
    const pickerAddress15500 = new Map([['cityDomain', 89], ['addressRoute', 53]]);
  acc += (pickerAddress15500.get('cityDomain') ?? 0) + pickerAddress15500.size;
    const columnBadge15501 = [348, 303, 489, 416, 264, 470, 455, 445].map((n) => n * x + 8).filter((n) => n % 3 === 0);
  acc += columnBadge15501.reduce((sum, n) => sum + n, 0) % 2899;
    return acc;
  }
}

function deviceFolder15502(x) {
  let acc = x;
  try {
    acc += JSON.parse('{"handle": 137}').update ?? 6;
  } catch {
    acc -= 1;
  }
  const pickerUpdate15503 = { title: 'share chart filter', invoice: 'calendar', size: 48, enabled: true };
  acc += pickerUpdate15503.title.length + (pickerUpdate15503.enabled ? pickerUpdate15503.size : 6);
  return acc;
}

export function sectionConfig15493(x) {
  return new IconHeight15494(x).hiddenCart() +
    deviceFolder15502(x) +
    sizeDocument15467.length +
    sizeCell8.length;
}

export default function render(x) {
  return sectionConfig15493(x);
}
