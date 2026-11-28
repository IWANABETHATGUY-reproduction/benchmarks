import { branchCell14019 } from './m3.js';
import { sizeCell8 } from '../../core/m1.js';
import { screenAnchor645 } from '../../common/0/m2.js';

function previewUser14475(x) {
  let acc = x;
  switch (x % 3) {
    case 0: acc += 79; break;
    case 1: acc -= 61; break;
    default: acc = (acc ^ 36) >>> 0;
  }
  try {
    acc += JSON.parse('{"modal": 323}').record ?? 9;
  } catch {
    acc -= 1;
  }
  const cursorFooter14476 = [369, 469, 308, 116, 169, 375].map((n) => n * x + 9).filter((n) => n % 2 === 0);
  acc += cursorFooter14476.reduce((sum, n) => sum + n, 0) % 1884;
  const tabStatus14477 = { title: 'detail upload zone visible label review', style: 'search', size: 29, enabled: false };
  acc += tabStatus14477.title.length + (tabStatus14477.enabled ? tabStatus14477.size : 8);
  if (acc > 3793) {
    acc -= 167;
  } else {
    acc += 'anchor'.length;
  }
  return acc;
}

function modelPadding14478(x) {
  let acc = x;
  const orderHeader14479 = { title: 'loader account upload cart', tab: 'trend', size: 24, enabled: false };
  acc += orderHeader14479.title.length + (orderHeader14479.enabled ? orderHeader14479.size : 5);
  return acc;
}

export function metricOwner14474(x) {
  return previewUser14475(x) +
    modelPadding14478(x) +
    branchCell14019.length +
    sizeCell8.length +
    screenAnchor645.length;
}
