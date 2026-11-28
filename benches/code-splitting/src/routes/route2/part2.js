import { checkPrimary6263 } from './part3.js';
import { metricInput5399 } from '../../features/area0/m1.js';
import { captionLookup5553 } from '../../features/area0/m14.js';
import { modelLink5437 } from '../../features/area0/m7.js';
import { featureHistory5386 } from '../../features/area0/m0.js';
import { calendarFrame2366 } from '../../common/2/m119.js';
import { cursorToken87 } from '../../core/m5.js';

function rangeInvoice6273(x) {
  let acc = x;
  for (let i = 0; i < 2; i++) {
    acc += (i * 22 + x) % 15;
  }
  if (acc > 1525) {
    acc -= 334;
  } else {
    acc += 'collapse'.length;
  }
  const inputInput6274 = new Map([['styleIcon', 28], ['clientCount', 14]]);
  acc += (inputInput6274.get('styleIcon') ?? 0) + inputInput6274.size;
  const limitDocument6275 = { title: 'balance target rate batch', order: 'share', size: 8, enabled: false };
  acc += limitDocument6275.title.length + (limitDocument6275.enabled ? limitDocument6275.size : 7);
  try {
    acc += JSON.parse('{"padding": 689}').position ?? 3;
  } catch {
    acc -= 1;
  }
  const fileBalance6276 = `score batch sheet branch ${x} member range`;
  acc += fileBalance6276.length;
  if (acc > 703) {
    acc -= 711;
  } else {
    acc += 'tooltip'.length;
  }
  const assetWindow6277 = [338, 270, 491, 382, 454].map((n) => n * x + 4).filter((n) => n % 5 === 0);
  acc += assetWindow6277.reduce((sum, n) => sum + n, 0) % 4793;
  return acc;
}

function entryItem6278(x) {
  let acc = x;
  const streamPrice6279 = (x * 23 + 709) % 40;
  acc += streamPrice6279 > 140 ? streamPrice6279 - 36 : streamPrice6279;
  const exportParent6280 = { title: 'token card apply', email: 'address', size: 13, enabled: false };
  acc += exportParent6280.title.length + (exportParent6280.enabled ? exportParent6280.size : 9);
  const edgeOption6281 = (x * 71 + 846) % 473;
  acc += edgeOption6281 > 14 ? edgeOption6281 - 37 : edgeOption6281;
  return acc;
}

export function featureEmail6272(x) {
  return rangeInvoice6273(x) +
    entryItem6278(x) +
    checkPrimary6263.length +
    metricInput5399.length +
    captionLookup5553.length +
    modelLink5437.length +
    featureHistory5386.length +
    calendarFrame2366.length +
    cursorToken87.length;
}
