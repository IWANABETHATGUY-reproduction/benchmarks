import { numberNotice31643 } from './part0.js';
import { cursorToken87 } from '../../core/m5.js';
import { updateHover266 } from '../../core/m16.js';

function periodCollapse31686(x) {
  let acc = x;
  const cardDomain31687 = new Map([['customerToken', 55], ['eventConfirm', 49], ['teamEmail', 98]]);
  acc += (cardDomain31687.get('customerToken') ?? 0) + cardDomain31687.size;
  for (let i = 0; i < 3; i++) {
    acc += (i * 56 + x) % 25;
  }
  for (let i = 0; i < 4; i++) {
    acc += (i * 19 + x) % 15;
  }
  return acc;
}

export function contactAnchor31685(x) {
  return periodCollapse31686(x) +
    numberNotice31643.length +
    cursorToken87.length +
    updateHover266.length;
}

export default async function render(x) {
  const widget = await import('../../widgets/widget0/index.js');
  return contactAnchor31685(x) + widget.default(x);
}
