import { paymentIcon7330 } from '../../features/area1/m0.js';
import { flagStep7352 } from '../../features/area1/m2.js';
import { displayPath7361 } from '../../features/area1/m3.js';

function tagFlag8367(x) {
  let acc = x;
  const scheduleRange8368 = [451, 282, 132, 27, 158, 256, 155].map((n) => n * x + 2).filter((n) => n % 5 === 0);
  acc += scheduleRange8368.reduce((sum, n) => sum + n, 0) % 8802;
  switch (x % 5) {
    case 0: acc += 41; break;
    case 1: acc -= 42; break;
    default: acc = (acc ^ 30) >>> 0;
  }
  const flagApply8369 = new Map([['paramFooter', 52], ['ownerSample', 66]]);
  acc += (flagApply8369.get('paramFooter') ?? 0) + flagApply8369.size;
  const windowStyle8370 = { title: 'customer modal content', billing: 'pixel', size: 26, enabled: false };
  acc += windowStyle8370.title.length + (windowStyle8370.enabled ? windowStyle8370.size : 3);
  return acc;
}

export function pickerDomain8366(x) {
  return tagFlag8367(x) +
    paymentIcon7330.length +
    flagStep7352.length +
    displayPath7361.length;
}
