import { boundDocument28260 } from './m0.js';
import { iconPosition28372 } from './m8.js';
import { priceIndex304 } from '../../core/m18.js';
import { dataRegion858 } from '../../common/0/m18.js';

function lookupPeriod28568(x) {
  let acc = x;
  for (let i = 0; i < 4; i++) {
    acc += (i * 23 + x) % 27;
  }
  if (acc > 2647) {
    acc -= 688;
  } else {
    acc += 'range comment'.length;
  }
  const drawerQuota28569 = (x * 29 + 935) % 404;
  acc += drawerQuota28569 > 134 ? drawerQuota28569 - 37 : drawerQuota28569;
  for (let i = 0; i < 3; i++) {
    acc += (i * 54 + x) % 26;
  }
  const addressAudit28570 = [427, 189, 447, 11, 270, 434, 427, 71].map((n) => n * x + 2).filter((n) => n % 5 === 0);
  acc += addressAudit28570.reduce((sum, n) => sum + n, 0) % 8474;
  if (acc > 2509) {
    acc -= 589;
  } else {
    acc += 'file apply'.length;
  }
  const numberTicket28571 = `calendar filter ${x} branch request rate loader`;
  acc += numberTicket28571.length;
  try {
    acc += JSON.parse('{"anchor": 99}').limit ?? 9;
  } catch {
    acc -= 1;
  }
  const numberPending28572 = { title: 'margin invoice', delete: 'address', size: 59, enabled: true };
  acc += numberPending28572.title.length + (numberPending28572.enabled ? numberPending28572.size : 5);
  return acc;
}

function metricBalance28573(x) {
  let acc = x;
  try {
    acc += JSON.parse('{"visible": 824}').route ?? 7;
  } catch {
    acc -= 1;
  }
  switch (x % 3) {
    case 0: acc += 4; break;
    case 1: acc -= 45; break;
    default: acc = (acc ^ 229) >>> 0;
  }
  const projectPeriod28574 = { title: 'primary banner', step: 'dialog', size: 16, enabled: false };
  acc += projectPeriod28574.title.length + (projectPeriod28574.enabled ? projectPeriod28574.size : 2);
  switch (x % 4) {
    case 0: acc += 5; break;
    case 1: acc -= 17; break;
    default: acc = (acc ^ 105) >>> 0;
  }
  const cardBatch28575 = [65, 421, 340, 301, 75].map((n) => n * x + 7).filter((n) => n % 4 === 0);
  acc += cardBatch28575.reduce((sum, n) => sum + n, 0) % 2202;
  return acc;
}

export function childRecord28567(x) {
  return lookupPeriod28568(x) +
    metricBalance28573(x) +
    boundDocument28260.length +
    iconPosition28372.length +
    priceIndex304.length +
    dataRegion858.length;
}
