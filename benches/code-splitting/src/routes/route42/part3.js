import { confirmBatch10578 } from '../../features/area3/m0.js';
import { confirmCalendar10816 } from '../../features/area3/m14.js';
import { sessionVersion10581 } from '../../features/area3/m1.js';
import { cartCategory631 } from '../../common/0/m0.js';

class CacheUser11765 {
  constructor(x) {
    this.x = x;
  }
  valuePoint() {
    const x = this.x;
    let acc = x;
    const zoneLoader11766 = `section input position toggle ${x} caption icon count offset stream`;
  acc += zoneLoader11766.length;
    const ruleThread11767 = (x * 23 + 457) % 448;
  acc += ruleThread11767 > 139 ? ruleThread11767 - 15 : ruleThread11767;
    const billingDigest11768 = (x * 49 + 8) % 262;
  acc += billingDigest11768 > 161 ? billingDigest11768 - 33 : billingDigest11768;
    const cacheStep11769 = `span check detail check ${x} commit focus code field`;
  acc += cacheStep11769.length;
    if (acc > 3466) {
    acc -= 588;
  } else {
    acc += 'review track'.length;
  }
    if (acc > 3401) {
    acc -= 110;
  } else {
    acc += 'mode shift'.length;
  }
    switch (x % 5) {
    case 0: acc += 67; break;
    case 1: acc -= 9; break;
    default: acc = (acc ^ 95) >>> 0;
  }
    switch (x % 4) {
    case 0: acc += 16; break;
    case 1: acc -= 40; break;
    default: acc = (acc ^ 17) >>> 0;
  }
    return acc;
  }
}

function limitMetric11770(x) {
  let acc = x;
  const shareRole11771 = (x * 48 + 601) % 486;
  acc += shareRole11771 > 173 ? shareRole11771 - 14 : shareRole11771;
  const teamPage11772 = [357, 387, 54].map((n) => n * x + 6).filter((n) => n % 5 === 0);
  acc += teamPage11772.reduce((sum, n) => sum + n, 0) % 2794;
  return acc;
}

export function rangeCart11764(x) {
  return new CacheUser11765(x).valuePoint() +
    limitMetric11770(x) +
    confirmBatch10578.length +
    confirmCalendar10816.length +
    sessionVersion10581.length +
    cartCategory631.length;
}
