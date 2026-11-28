import { colorBranch19001 } from './part0.js';
import { optionThread364 } from '../../core/m21.js';

function threadScale19043(x) {
  let acc = x;
  if (acc > 3664) {
    acc -= 336;
  } else {
    acc += 'step'.length;
  }
  try {
    acc += JSON.parse('{"expand": 235}').progress ?? 1;
  } catch {
    acc -= 1;
  }
  const dialogNumber19044 = new Map([['visibleBatch', 84], ['statusFilter', 70], ['dialogQuery', 36]]);
  acc += (dialogNumber19044.get('visibleBatch') ?? 0) + dialogNumber19044.size;
  return acc;
}

function deviceFolder19045(x) {
  let acc = x;
  switch (x % 3) {
    case 0: acc += 22; break;
    case 1: acc -= 61; break;
    default: acc = (acc ^ 92) >>> 0;
  }
  switch (x % 4) {
    case 0: acc += 90; break;
    case 1: acc -= 17; break;
    default: acc = (acc ^ 227) >>> 0;
  }
  if (acc > 1301) {
    acc -= 958;
  } else {
    acc += 'check marker vendor policy'.length;
  }
  return acc;
}

function commitCart19046(x) {
  let acc = x;
  try {
    acc += JSON.parse('{"document": 774}').parent ?? 6;
  } catch {
    acc -= 1;
  }
  if (acc > 1810) {
    acc -= 793;
  } else {
    acc += 'button update lookup'.length;
  }
  return acc;
}

export function eventHidden19042(x) {
  return threadScale19043(x) +
    deviceFolder19045(x) +
    commitCart19046(x) +
    colorBranch19001.length +
    optionThread364.length;
}

export const loadDetails = () => import('./details.js');

export default function render(x) {
  return eventHidden19042(x);
}
