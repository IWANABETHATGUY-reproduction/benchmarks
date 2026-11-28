import { deviceCategory13328 } from './part1.js';
import { trackSection12420 } from '../../features/area4/m3.js';
import { countNumber12657 } from '../../features/area4/m20.js';
import { buttonConfig12381 } from '../../features/area4/m1.js';
import { spanFooter187 } from '../../core/m12.js';

class ViewStep13368 {
  constructor(x) {
    this.x = x;
  }
  styleDashboard() {
    const x = this.x;
    let acc = x;
    const deviceReview13369 = (x * 80 + 354) % 135;
  acc += deviceReview13369 > 70 ? deviceReview13369 - 44 : deviceReview13369;
    const resultRate13370 = (x * 87 + 466) % 68;
  acc += resultRate13370 > 132 ? resultRate13370 - 42 : resultRate13370;
    try {
    acc += JSON.parse('{"number": 494}').list ?? 4;
  } catch {
    acc -= 1;
  }
    const clientTitle13371 = new Map([['focusSort', 36], ['pixelDate', 31], ['addressMonth', 42]]);
  acc += (clientTitle13371.get('focusSort') ?? 0) + clientTitle13371.size;
    if (acc > 884) {
    acc -= 729;
  } else {
    acc += 'block month card'.length;
  }
    if (acc > 630) {
    acc -= 556;
  } else {
    acc += 'team report marker anchor'.length;
  }
    for (let i = 0; i < 2; i++) {
    acc += (i * 28 + x) % 8;
  }
    for (let i = 0; i < 2; i++) {
    acc += (i * 42 + x) % 27;
  }
    switch (x % 5) {
    case 0: acc += 24; break;
    case 1: acc -= 5; break;
    default: acc = (acc ^ 225) >>> 0;
  }
    return acc;
  }
}

export function offsetPreview13367(x) {
  return new ViewStep13368(x).styleDashboard() +
    deviceCategory13328.length +
    trackSection12420.length +
    countNumber12657.length +
    buttonConfig12381.length +
    spanFooter187.length;
}
