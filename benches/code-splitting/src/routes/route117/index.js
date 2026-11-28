import { planEvent22613 } from './part0.js';
import { scheduleEditor116 } from '../../core/m6.js';

function labelCode22633(x) {
  let acc = x;
  const folderPending22634 = new Map([['accountQueue', 6], ['itemExpand', 30], ['styleEvent', 31], ['updateDevice', 0], ['ticketOffset', 0]]);
  acc += (folderPending22634.get('accountQueue') ?? 0) + folderPending22634.size;
  for (let i = 0; i < 4; i++) {
    acc += (i * 41 + x) % 16;
  }
  const inputOffset22635 = `email data limit check ${x} expand feature calendar notice screen`;
  acc += inputOffset22635.length;
  return acc;
}

export function vendorRecord22632(x) {
  return labelCode22633(x) +
    planEvent22613.length +
    scheduleEditor116.length;
}

export const loadDetails = () => import('./details.js');

export default function render(x) {
  return vendorRecord22632(x);
}
