import { policyBatch16294 } from './part1.js';
import { noticeStatus15708 } from '../../features/area6/m0.js';
import { calendarPolicy15759 } from '../../features/area6/m4.js';
import { contextDigest16056 } from '../../features/area6/m27.js';
import { pageSelect15850 } from '../../features/area6/m13.js';

function requestVendor16305(x) {
  let acc = x;
  if (acc > 138) {
    acc -= 827;
  } else {
    acc += 'balance detail cluster'.length;
  }
  const dataStream16306 = { title: 'picker page caption', customer: 'category', size: 14, enabled: false };
  acc += dataStream16306.title.length + (dataStream16306.enabled ? dataStream16306.size : 1);
  return acc;
}

export function applyLocale16304(x) {
  return requestVendor16305(x) +
    policyBatch16294.length +
    noticeStatus15708.length +
    calendarPolicy15759.length +
    contextDigest16056.length +
    pageSelect15850.length;
}
