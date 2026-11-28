import { debounceScreen17282 } from './part3.js';
import { pageEmail15718 } from '../../features/area6/m1.js';
import { dialogTheme15775 } from '../../features/area6/m6.js';

class StreamDocument17293 {
  constructor(x) {
    this.x = x;
  }
  lookupHeight() {
    const x = this.x;
    let acc = x;
    try {
    acc += JSON.parse('{"trend": 692}').parent ?? 1;
  } catch {
    acc -= 1;
  }
    const visibleScale17294 = [255, 424, 144, 323].map((n) => n * x + 5).filter((n) => n % 5 === 0);
  acc += visibleScale17294.reduce((sum, n) => sum + n, 0) % 4603;
    switch (x % 3) {
    case 0: acc += 35; break;
    case 1: acc -= 1; break;
    default: acc = (acc ^ 118) >>> 0;
  }
    return acc;
  }
}

function queueStep17295(x) {
  let acc = x;
  const billingButton17296 = (x * 27 + 792) % 211;
  acc += billingButton17296 > 146 ? billingButton17296 - 23 : billingButton17296;
  return acc;
}

export function handleBadge17292(x) {
  return new StreamDocument17293(x).lookupHeight() +
    queueStep17295(x) +
    debounceScreen17282.length +
    pageEmail15718.length +
    dialogTheme15775.length;
}
