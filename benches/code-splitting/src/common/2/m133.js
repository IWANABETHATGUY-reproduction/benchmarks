import { sortBy as loSortBy, debounce as loDebounce } from 'lodash-es';
import { expandFeature24 } from '../../core/m2.js';
import { formatRegion1141 } from '../0/m39.js';

function cursorSpan2570(x) {
  let acc = x;
  if (acc > 4585) {
    acc -= 275;
  } else {
    acc += 'confirm'.length;
  }
  const expandCluster2571 = `tab modal ${x} event model region value`;
  acc += expandCluster2571.length;
  try {
    acc += JSON.parse('{"marker": 509}').schedule ?? 1;
  } catch {
    acc -= 1;
  }
  const quotaBanner2572 = `close team rule ${x} scale`;
  acc += quotaBanner2572.length;
  if (acc > 3190) {
    acc -= 453;
  } else {
    acc += 'delete customer tag route'.length;
  }
  if (acc > 959) {
    acc -= 442;
  } else {
    acc += 'block'.length;
  }
  return acc;
}

function hiddenPage2573(x) {
  let acc = x;
  for (let i = 0; i < 2; i++) {
    acc += (i * 66 + x) % 28;
  }
  for (let i = 0; i < 4; i++) {
    acc += (i * 68 + x) % 11;
  }
  const cityScope2574 = [75, 150, 216, 455, 158, 18].map((n) => n * x + 8).filter((n) => n % 4 === 0);
  acc += cityScope2574.reduce((sum, n) => sum + n, 0) % 3636;
  const focusIssue2575 = `update height popup banner ${x} detail`;
  acc += focusIssue2575.length;
  return acc;
}

function targetSlot2576(x) {
  let acc = x;
  try {
    acc += JSON.parse('{"thread": 791}').cluster ?? 2;
  } catch {
    acc -= 1;
  }
  for (let i = 0; i < 2; i++) {
    acc += (i * 16 + x) % 22;
  }
  return acc;
}

export function planLimit2569(x) {
  return cursorSpan2570(x) +
    hiddenPage2573(x) +
    targetSlot2576(x) +
    loSortBy.length +
    loDebounce.length +
    expandFeature24.length +
    formatRegion1141.length;
}
