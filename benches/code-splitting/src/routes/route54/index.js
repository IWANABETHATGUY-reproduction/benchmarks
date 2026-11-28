import { paddingData13610 } from './part0.js';
import { sizeCell8 } from '../../core/m1.js';
import { rowContext254 } from '../../core/m15.js';

function draftProgress13634(x) {
  let acc = x;
  const paddingStream13635 = { title: 'step review cart', confirm: 'share', size: 6, enabled: true };
  acc += paddingStream13635.title.length + (paddingStream13635.enabled ? paddingStream13635.size : 3);
  const metricHidden13636 = new Map([['memberChannel', 32], ['targetAction', 58], ['timerCommit', 67], ['ticketCursor', 48]]);
  acc += (metricHidden13636.get('memberChannel') ?? 0) + metricHidden13636.size;
  return acc;
}

export function indexSearch13633(x) {
  return draftProgress13634(x) +
    paddingData13610.length +
    sizeCell8.length +
    rowContext254.length;
}

export default function render(x) {
  return indexSearch13633(x);
}
