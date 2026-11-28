import { sizeSlot14595 } from './part3.js';
import { domainFilter14037 } from '../../features/area5/m4.js';
import { branchCell14019 } from '../../features/area5/m3.js';
import { tabCategory672 } from '../../common/0/m6.js';

function tabHandle14607(x) {
  let acc = x;
  const workspaceSample14608 = [243, 418, 95, 463, 129].map((n) => n * x + 5).filter((n) => n % 5 === 0);
  acc += workspaceSample14608.reduce((sum, n) => sum + n, 0) % 7009;
  const childCheck14609 = { title: 'apply value', pending: 'plan', size: 62, enabled: true };
  acc += childCheck14609.title.length + (childCheck14609.enabled ? childCheck14609.size : 6);
  if (acc > 1794) {
    acc -= 616;
  } else {
    acc += 'image thread notice shift'.length;
  }
  switch (x % 4) {
    case 0: acc += 37; break;
    case 1: acc -= 47; break;
    default: acc = (acc ^ 108) >>> 0;
  }
  const metricEvent14610 = (x * 57 + 422) % 350;
  acc += metricEvent14610 > 197 ? metricEvent14610 - 8 : metricEvent14610;
  const previewScale14611 = `address account export ${x} thread task loader`;
  acc += previewScale14611.length;
  return acc;
}

function teamFolder14612(x) {
  let acc = x;
  for (let i = 0; i < 4; i++) {
    acc += (i * 43 + x) % 26;
  }
  for (let i = 0; i < 3; i++) {
    acc += (i * 56 + x) % 20;
  }
  return acc;
}

export function listEvent14606(x) {
  return tabHandle14607(x) +
    teamFolder14612(x) +
    sizeSlot14595.length +
    domainFilter14037.length +
    branchCell14019.length +
    tabCategory672.length;
}
