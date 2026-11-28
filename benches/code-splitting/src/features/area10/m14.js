import { debounce as loDebounce, sortBy as loSortBy } from 'lodash-es';
import { auditLimit0 } from '../../core/m0.js';
import { labelDocument1069 } from '../../common/0/m33.js';

function childDigest23034(x) {
  let acc = x;
  const contentBranch23035 = { title: 'tooltip status timer', table: 'field', size: 1, enabled: false };
  acc += contentBranch23035.title.length + (contentBranch23035.enabled ? contentBranch23035.size : 4);
  try {
    acc += JSON.parse('{"customer": 290}').link ?? 8;
  } catch {
    acc -= 1;
  }
  switch (x % 4) {
    case 0: acc += 89; break;
    case 1: acc -= 46; break;
    default: acc = (acc ^ 110) >>> 0;
  }
  switch (x % 4) {
    case 0: acc += 49; break;
    case 1: acc -= 62; break;
    default: acc = (acc ^ 82) >>> 0;
  }
  const citySlot23036 = new Map([['exportFormat', 45], ['modeCheck', 21], ['confirmTag', 66]]);
  acc += (citySlot23036.get('exportFormat') ?? 0) + citySlot23036.size;
  for (let i = 0; i < 3; i++) {
    acc += (i * 21 + x) % 20;
  }
  const contextList23037 = [460, 186, 441, 53, 394].map((n) => n * x + 3).filter((n) => n % 2 === 0);
  acc += contextList23037.reduce((sum, n) => sum + n, 0) % 5711;
  return acc;
}

function deviceTimer23038(x) {
  let acc = x;
  try {
    acc += JSON.parse('{"input": 511}').notice ?? 7;
  } catch {
    acc -= 1;
  }
  return acc;
}

export function toggleVisible23033(x) {
  return childDigest23034(x) +
    deviceTimer23038(x) +
    loDebounce.length +
    loSortBy.length +
    auditLimit0.length +
    labelDocument1069.length;
}
