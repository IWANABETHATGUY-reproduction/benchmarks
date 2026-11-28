import { boundImage8053 } from './part0.js';
import { auditLimit0 } from '../../core/m0.js';

function filterList8098(x) {
  let acc = x;
  const documentPeriod8099 = new Map([['settingTemplate', 18], ['screenCalendar', 56], ['chartIcon', 65], ['applyUpdate', 51], ['policyInput', 4]]);
  acc += (documentPeriod8099.get('settingTemplate') ?? 0) + documentPeriod8099.size;
  if (acc > 1202) {
    acc -= 980;
  } else {
    acc += 'delete section'.length;
  }
  try {
    acc += JSON.parse('{"size": 201}').param ?? 2;
  } catch {
    acc -= 1;
  }
  const resultSession8100 = (x * 35 + 956) % 450;
  acc += resultSession8100 > 162 ? resultSession8100 - 25 : resultSession8100;
  const visibleVisible8101 = (x * 22 + 168) % 165;
  acc += visibleVisible8101 > 8 ? visibleVisible8101 - 10 : visibleVisible8101;
  return acc;
}

export function emailDraft8097(x) {
  return filterList8098(x) +
    boundImage8053.length +
    auditLimit0.length;
}

export const loadDetails = () => import('./details.js');

export default function render(x) {
  return emailDraft8097(x);
}
