import { clusterCode27757 } from './part0.js';
import { countComment139 } from '../../core/m9.js';
import { sizeCell8 } from '../../core/m1.js';

function paramEntry27769(x) {
  let acc = x;
  switch (x % 5) {
    case 0: acc += 29; break;
    case 1: acc -= 72; break;
    default: acc = (acc ^ 116) >>> 0;
  }
  try {
    acc += JSON.parse('{"view": 964}').price ?? 3;
  } catch {
    acc -= 1;
  }
  return acc;
}

export function listUpload27768(x) {
  return paramEntry27769(x) +
    clusterCode27757.length +
    countComment139.length +
    sizeCell8.length;
}

export const loadDetails = () => import('./details.js');

export default async function render(x) {
  const widget = await import('../../widgets/widget1/index.js');
  return listUpload27768(x) + widget.default(x);
}
