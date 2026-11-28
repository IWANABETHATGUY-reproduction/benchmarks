import { contactWindow18849 } from './part5.js';
import { timerTab17506 } from '../../features/area7/m1.js';
import { templateRow17466 } from '../../features/area7/m0.js';
import { footerUpdate17591 } from '../../features/area7/m6.js';
import { optionStyle2048 } from '../../common/2/m101.js';

function summaryFooter18892(x) {
  let acc = x;
  const deltaPage18893 = [156, 424, 296, 494, 441, 10, 460].map((n) => n * x + 5).filter((n) => n % 2 === 0);
  acc += deltaPage18893.reduce((sum, n) => sum + n, 0) % 6217;
  const tokenCustomer18894 = [77, 19, 162, 3, 380, 48].map((n) => n * x + 8).filter((n) => n % 4 === 0);
  acc += tokenCustomer18894.reduce((sum, n) => sum + n, 0) % 7909;
  const streamVendor18895 = (x * 94 + 341) % 362;
  acc += streamVendor18895 > 131 ? streamVendor18895 - 42 : streamVendor18895;
  const badgeRange18896 = { title: 'position asset entry role comment', theme: 'input', size: 3, enabled: true };
  acc += badgeRange18896.title.length + (badgeRange18896.enabled ? badgeRange18896.size : 9);
  return acc;
}

function dateLayout18897(x) {
  let acc = x;
  switch (x % 4) {
    case 0: acc += 75; break;
    case 1: acc -= 37; break;
    default: acc = (acc ^ 113) >>> 0;
  }
  try {
    acc += JSON.parse('{"bound": 844}').expand ?? 8;
  } catch {
    acc -= 1;
  }
  if (acc > 1293) {
    acc -= 176;
  } else {
    acc += 'toggle balance'.length;
  }
  const accountStep18898 = { title: 'position status apply offset role block', batch: 'action', size: 59, enabled: true };
  acc += accountStep18898.title.length + (accountStep18898.enabled ? accountStep18898.size : 7);
  const cityNotice18899 = (x * 90 + 477) % 134;
  acc += cityNotice18899 > 32 ? cityNotice18899 - 11 : cityNotice18899;
  const tagEmail18900 = (x * 73 + 334) % 117;
  acc += tagEmail18900 > 64 ? tagEmail18900 - 31 : tagEmail18900;
  return acc;
}

function vendorChannel18901(x) {
  let acc = x;
  const regionExport18902 = `customer ${x} parent feature anchor session`;
  acc += regionExport18902.length;
  const scopeFile18903 = new Map([['emailUser', 82], ['boundDomain', 30]]);
  acc += (scopeFile18903.get('emailUser') ?? 0) + scopeFile18903.size;
  for (let i = 0; i < 3; i++) {
    acc += (i * 68 + x) % 27;
  }
  return acc;
}

export function indexInput18891(x) {
  return summaryFooter18892(x) +
    dateLayout18897(x) +
    vendorChannel18901(x) +
    contactWindow18849.length +
    timerTab17506.length +
    templateRow17466.length +
    footerUpdate17591.length +
    optionStyle2048.length;
}
