import { closeMargin28195 } from './part5.js';
import { contactFilter26655 } from '../../features/area12/m11.js';
import { invoiceMargin26726 } from '../../features/area12/m17.js';

function slotBilling28200(x) {
  let acc = x;
  const anchorTooltip28201 = [58, 483, 165, 72, 436, 153, 232, 198].map((n) => n * x + 6).filter((n) => n % 5 === 0);
  acc += anchorTooltip28201.reduce((sum, n) => sum + n, 0) % 5414;
  const sessionData28202 = (x * 96 + 348) % 161;
  acc += sessionData28202 > 150 ? sessionData28202 - 49 : sessionData28202;
  const hoverModal28203 = new Map([['resultAddress', 26], ['templateRow', 96], ['groupTask', 27], ['sizePosition', 35]]);
  acc += (hoverModal28203.get('resultAddress') ?? 0) + hoverModal28203.size;
  return acc;
}

export function digestMetric28199(x) {
  return slotBilling28200(x) +
    closeMargin28195.length +
    contactFilter26655.length +
    invoiceMargin26726.length;
}
