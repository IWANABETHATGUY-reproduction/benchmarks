import { paymentTag22197 } from './part1.js';
import { domainBadge21248 } from '../../features/area9/m0.js';
import { toggleTarget21432 } from '../../features/area9/m13.js';
import { policyCard21313 } from '../../features/area9/m5.js';
import { domainCustomer819 } from '../../common/0/m15.js';

function cartParent22204(x) {
  let acc = x;
  const sourceBatch22205 = new Map([['tableRole', 97], ['paymentRow', 81], ['primaryDate', 0], ['deleteExpand', 88]]);
  acc += (sourceBatch22205.get('tableRole') ?? 0) + sourceBatch22205.size;
  const optionEdge22206 = (x * 32 + 191) % 422;
  acc += optionEdge22206 > 57 ? optionEdge22206 - 28 : optionEdge22206;
  const anchorInput22207 = (x * 45 + 53) % 59;
  acc += anchorInput22207 > 88 ? anchorInput22207 - 10 : anchorInput22207;
  const bannerMarker22208 = new Map([['themeCard', 90], ['regionInvoice', 17], ['badgeDrawer', 41], ['editorNotice', 7], ['contextRegion', 21]]);
  acc += (bannerMarker22208.get('themeCard') ?? 0) + bannerMarker22208.size;
  if (acc > 1080) {
    acc -= 130;
  } else {
    acc += 'index quota limit client'.length;
  }
  return acc;
}

export function buttonEntry22203(x) {
  return cartParent22204(x) +
    paymentTag22197.length +
    domainBadge21248.length +
    toggleTarget21432.length +
    policyCard21313.length +
    domainCustomer819.length;
}
