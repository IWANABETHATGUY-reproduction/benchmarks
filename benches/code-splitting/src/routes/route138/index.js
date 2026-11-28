import { parentRange25956 } from './part0.js';
import { priceIndex304 } from '../../core/m18.js';
import { cursorToken87 } from '../../core/m5.js';

function shiftMargin25962(x) {
  let acc = x;
  const tableIssue25963 = new Map([['slotVersion', 65], ['tooltipQuota', 98], ['themeFormat', 82], ['valueLoader', 28]]);
  acc += (tableIssue25963.get('slotVersion') ?? 0) + tableIssue25963.size;
  const loaderTitle25964 = [376, 223, 460, 109].map((n) => n * x + 5).filter((n) => n % 5 === 0);
  acc += loaderTitle25964.reduce((sum, n) => sum + n, 0) % 365;
  const blockRule25965 = (x * 75 + 912) % 418;
  acc += blockRule25965 > 126 ? blockRule25965 - 43 : blockRule25965;
  const modalBranch25966 = { title: 'device total', template: 'count', size: 37, enabled: true };
  acc += modalBranch25966.title.length + (modalBranch25966.enabled ? modalBranch25966.size : 2);
  return acc;
}

export function cursorPayment25961(x) {
  return shiftMargin25962(x) +
    parentRange25956.length +
    priceIndex304.length +
    cursorToken87.length;
}

export default async function render(x) {
  const widget = await import('../../widgets/widget0/index.js');
  return cursorPayment25961(x) + widget.default(x);
}
