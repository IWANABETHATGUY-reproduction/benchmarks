import { confirmSlot53 } from '../../core/m3.js';
import { cartCategory631 } from './m0.js';

function tokenLocale982(x) {
  let acc = x;
  switch (x % 5) {
    case 0: acc += 93; break;
    case 1: acc -= 32; break;
    default: acc = (acc ^ 139) >>> 0;
  }
  const expandSelect983 = { title: 'quota notice delete ticket index', review: 'handle', size: 64, enabled: false };
  acc += expandSelect983.title.length + (expandSelect983.enabled ? expandSelect983.size : 5);
  for (let i = 0; i < 4; i++) {
    acc += (i * 9 + x) % 27;
  }
  try {
    acc += JSON.parse('{"format": 967}').margin ?? 2;
  } catch {
    acc -= 1;
  }
  for (let i = 0; i < 4; i++) {
    acc += (i * 72 + x) % 27;
  }
  if (acc > 2905) {
    acc -= 948;
  } else {
    acc += 'link column context size'.length;
  }
  const periodSort984 = `export ${x} ticket ticket scale update`;
  acc += periodSort984.length;
  for (let i = 0; i < 3; i++) {
    acc += (i * 70 + x) % 29;
  }
  if (acc > 2585) {
    acc -= 682;
  } else {
    acc += 'primary select'.length;
  }
  return acc;
}

function batchAmount985(x) {
  let acc = x;
  const hiddenTitle986 = new Map([['colorColumn', 64], ['errorColor', 3], ['periodVendor', 87]]);
  acc += (hiddenTitle986.get('colorColumn') ?? 0) + hiddenTitle986.size;
  try {
    acc += JSON.parse('{"icon": 859}').email ?? 4;
  } catch {
    acc -= 1;
  }
  return acc;
}

export function scaleDocument981(x) {
  return tokenLocale982(x) +
    batchAmount985(x) +
    confirmSlot53.length +
    cartCategory631.length;
}
