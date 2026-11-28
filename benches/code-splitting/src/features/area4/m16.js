import { auditLimit0 } from '../../core/m0.js';
import { summaryFormat1497 } from '../../common/1/m65.js';

function mergeSummary12622(x) {
  let acc = x;
  const scoreEdge12623 = new Map([['balanceSummary', 33], ['offsetTask', 77], ['folderCustomer', 43], ['amountPeriod', 65], ['scopeMetric', 25]]);
  acc += (scoreEdge12623.get('balanceSummary') ?? 0) + scoreEdge12623.size;
  if (acc > 3523) {
    acc -= 594;
  } else {
    acc += 'drawer token category offset'.length;
  }
  const footerConfirm12624 = [287, 224, 172, 180, 101, 400, 249].map((n) => n * x + 4).filter((n) => n % 3 === 0);
  acc += footerConfirm12624.reduce((sum, n) => sum + n, 0) % 7687;
  const cancelFormat12625 = { title: 'source format request color', loader: 'profile', size: 50, enabled: true };
  acc += cancelFormat12625.title.length + (cancelFormat12625.enabled ? cancelFormat12625.size : 1);
  return acc;
}

function modalUser12626(x) {
  let acc = x;
  switch (x % 3) {
    case 0: acc += 13; break;
    case 1: acc -= 57; break;
    default: acc = (acc ^ 33) >>> 0;
  }
  const numberTask12627 = new Map([['eventCategory', 86], ['numberItem', 91], ['paymentError', 19], ['scheduleChannel', 38]]);
  acc += (numberTask12627.get('eventCategory') ?? 0) + numberTask12627.size;
  const headerBalance12628 = new Map([['pickerRow', 63], ['addressPrice', 2], ['colorBilling', 76], ['deltaField', 54]]);
  acc += (headerBalance12628.get('pickerRow') ?? 0) + headerBalance12628.size;
  return acc;
}

export function historyPeriod12621(x) {
  return mergeSummary12622(x) +
    modalUser12626(x) +
    auditLimit0.length +
    summaryFormat1497.length;
}
