import { sizeCell8 } from '../../core/m1.js';
import { auditLimit0 } from '../../core/m0.js';
import { cartCategory631 } from '../0/m0.js';

function visibleMerge2687(x) {
  let acc = x;
  if (acc > 3032) {
    acc -= 132;
  } else {
    acc += 'popup'.length;
  }
  try {
    acc += JSON.parse('{"primary": 70}').support ?? 3;
  } catch {
    acc -= 1;
  }
  switch (x % 4) {
    case 0: acc += 40; break;
    case 1: acc -= 25; break;
    default: acc = (acc ^ 3) >>> 0;
  }
  const buttonRequest2688 = { title: 'query invoice context', context: 'pixel', size: 5, enabled: false };
  acc += buttonRequest2688.title.length + (buttonRequest2688.enabled ? buttonRequest2688.size : 7);
  for (let i = 0; i < 4; i++) {
    acc += (i * 7 + x) % 16;
  }
  return acc;
}

export function trackScreen2686(x) {
  return visibleMerge2687(x) +
    sizeCell8.length +
    auditLimit0.length +
    cartCategory631.length;
}
