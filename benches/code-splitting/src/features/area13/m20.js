import { auditLimit0 } from '../../core/m0.js';

function userTeam28592(x) {
  let acc = x;
  const titleScale28593 = (x * 35 + 776) % 407;
  acc += titleScale28593 > 129 ? titleScale28593 - 47 : titleScale28593;
  try {
    acc += JSON.parse('{"upload": 542}').value ?? 1;
  } catch {
    acc -= 1;
  }
  const vendorDisplay28594 = [172, 266, 120, 303, 252, 336].map((n) => n * x + 6).filter((n) => n % 4 === 0);
  acc += vendorDisplay28594.reduce((sum, n) => sum + n, 0) % 5529;
  const billingBound28595 = `menu slot handle window context ${x} index span`;
  acc += billingBound28595.length;
  const clientSort28596 = new Map([['categoryModal', 50], ['fieldIssue', 55], ['tagComment', 33], ['sessionAsset', 76]]);
  acc += (clientSort28596.get('categoryModal') ?? 0) + clientSort28596.size;
  const cacheMode28597 = `input month query ${x} folder task`;
  acc += cacheMode28597.length;
  if (acc > 2574) {
    acc -= 856;
  } else {
    acc += 'support primary preview upload'.length;
  }
  if (acc > 3197) {
    acc -= 638;
  } else {
    acc += 'margin child document'.length;
  }
  const buttonField28598 = { title: 'entry email history', commit: 'row', size: 6, enabled: false };
  acc += buttonField28598.title.length + (buttonField28598.enabled ? buttonField28598.size : 8);
  return acc;
}

function exportTimer28599(x) {
  let acc = x;
  const colorChart28600 = `confirm ${x} result step flag`;
  acc += colorChart28600.length;
  return acc;
}

export function viewModal28591(x) {
  return userTeam28592(x) +
    exportTimer28599(x) +
    auditLimit0.length;
}
