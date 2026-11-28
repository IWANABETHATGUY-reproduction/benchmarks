import { progressPayment10130 } from './part0.js';
import { countComment139 } from '../../core/m9.js';
import { eventLookup291 } from '../../core/m17.js';

function storePopup10153(x) {
  let acc = x;
  for (let i = 0; i < 2; i++) {
    acc += (i * 27 + x) % 9;
  }
  const profileStatus10154 = new Map([['mergeMenu', 97], ['memberStatus', 24]]);
  acc += (profileStatus10154.get('mergeMenu') ?? 0) + profileStatus10154.size;
  const noticeLink10155 = [367, 372, 231].map((n) => n * x + 7).filter((n) => n % 4 === 0);
  acc += noticeLink10155.reduce((sum, n) => sum + n, 0) % 3037;
  return acc;
}

function recordTrend10156(x) {
  let acc = x;
  const expandLimit10157 = new Map([['positionClient', 73], ['amountPending', 98], ['versionCalendar', 32], ['ticketProject', 43]]);
  acc += (expandLimit10157.get('positionClient') ?? 0) + expandLimit10157.size;
  return acc;
}

export function groupBlock10152(x) {
  return storePopup10153(x) +
    recordTrend10156(x) +
    progressPayment10130.length +
    countComment139.length +
    eventLookup291.length;
}

export const loadDetails = () => import('./details.js');

export default function render(x) {
  return groupBlock10152(x);
}
