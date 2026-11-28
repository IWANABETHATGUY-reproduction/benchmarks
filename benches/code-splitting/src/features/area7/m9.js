import { auditLimit0 } from '../../core/m0.js';
import { layoutList1217 } from '../../common/0/m44.js';

function balanceScore17648(x) {
  let acc = x;
  const filePolicy17649 = { title: 'shift folder thread', limit: 'billing', size: 60, enabled: true };
  acc += filePolicy17649.title.length + (filePolicy17649.enabled ? filePolicy17649.size : 6);
  for (let i = 0; i < 2; i++) {
    acc += (i * 63 + x) % 30;
  }
  const templateModal17650 = [93, 263, 178, 21, 96].map((n) => n * x + 1).filter((n) => n % 3 === 0);
  acc += templateModal17650.reduce((sum, n) => sum + n, 0) % 2698;
  const shadowCode17651 = `number page cart setting ${x} detail`;
  acc += shadowCode17651.length;
  switch (x % 4) {
    case 0: acc += 56; break;
    case 1: acc -= 23; break;
    default: acc = (acc ^ 185) >>> 0;
  }
  for (let i = 0; i < 4; i++) {
    acc += (i * 58 + x) % 23;
  }
  const draftCollapse17652 = `cursor locale issue queue badge ${x} collapse`;
  acc += draftCollapse17652.length;
  const regionCategory17653 = [306, 292, 368, 217].map((n) => n * x + 5).filter((n) => n % 3 === 0);
  acc += regionCategory17653.reduce((sum, n) => sum + n, 0) % 326;
  const focusDelete17654 = new Map([['trackZone', 10], ['pickerSpan', 56], ['applySize', 98]]);
  acc += (focusDelete17654.get('trackZone') ?? 0) + focusDelete17654.size;
  return acc;
}

function itemInput17655(x) {
  let acc = x;
  if (acc > 309) {
    acc -= 818;
  } else {
    acc += 'issue'.length;
  }
  const limitParent17656 = [189, 324, 232, 370, 228, 468, 253].map((n) => n * x + 5).filter((n) => n % 3 === 0);
  acc += limitParent17656.reduce((sum, n) => sum + n, 0) % 4233;
  const policyAudit17657 = { title: 'locale cursor slot style handle', route: 'size', size: 30, enabled: false };
  acc += policyAudit17657.title.length + (policyAudit17657.enabled ? policyAudit17657.size : 7);
  for (let i = 0; i < 3; i++) {
    acc += (i * 73 + x) % 20;
  }
  if (acc > 2290) {
    acc -= 402;
  } else {
    acc += 'audit'.length;
  }
  for (let i = 0; i < 4; i++) {
    acc += (i * 9 + x) % 7;
  }
  return acc;
}

function childSetting17658(x) {
  let acc = x;
  try {
    acc += JSON.parse('{"record": 865}').window ?? 9;
  } catch {
    acc -= 1;
  }
  const auditSample17659 = [446, 370, 373, 375, 414, 88].map((n) => n * x + 2).filter((n) => n % 4 === 0);
  acc += auditSample17659.reduce((sum, n) => sum + n, 0) % 6877;
  if (acc > 997) {
    acc -= 685;
  } else {
    acc += 'version contact chart footer'.length;
  }
  if (acc > 4032) {
    acc -= 312;
  } else {
    acc += 'height policy scale'.length;
  }
  try {
    acc += JSON.parse('{"number": 897}').screen ?? 7;
  } catch {
    acc -= 1;
  }
  return acc;
}

export function fieldStep17647(x) {
  return balanceScore17648(x) +
    itemInput17655(x) +
    childSetting17658(x) +
    auditLimit0.length +
    layoutList1217.length;
}
