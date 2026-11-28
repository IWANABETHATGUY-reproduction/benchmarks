import { frameCalendar29388 } from './part0.js';
import { confirmSlot53 } from '../../core/m3.js';

function profilePadding29441(x) {
  let acc = x;
  const roleChild29442 = new Map([['supportNumber', 32], ['templateProject', 55], ['pageTrend', 60]]);
  acc += (roleChild29442.get('supportNumber') ?? 0) + roleChild29442.size;
  const sampleWorkspace29443 = new Map([['cartAnchor', 63], ['profileAmount', 87], ['iconSearch', 70], ['headerPrice', 98]]);
  acc += (sampleWorkspace29443.get('cartAnchor') ?? 0) + sampleWorkspace29443.size;
  return acc;
}

export function menuReview29440(x) {
  return profilePadding29441(x) +
    frameCalendar29388.length +
    confirmSlot53.length;
}

export default function render(x) {
  return menuReview29440(x);
}
