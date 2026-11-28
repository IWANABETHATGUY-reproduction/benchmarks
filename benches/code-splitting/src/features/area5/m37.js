import { sizeTeam14006 } from './m1.js';
import { auditLimit0 } from '../../core/m0.js';
import { tabCategory672 } from '../../common/0/m6.js';

function historyParam14565(x) {
  let acc = x;
  if (acc > 4326) {
    acc -= 753;
  } else {
    acc += 'button scale workspace'.length;
  }
  if (acc > 1853) {
    acc -= 552;
  } else {
    acc += 'feature draft hover'.length;
  }
  if (acc > 866) {
    acc -= 790;
  } else {
    acc += 'feature'.length;
  }
  const cardVendor14566 = new Map([['contextDomain', 63], ['marginMetric', 41], ['progressAddress', 63]]);
  acc += (cardVendor14566.get('contextDomain') ?? 0) + cardVendor14566.size;
  for (let i = 0; i < 3; i++) {
    acc += (i * 63 + x) % 27;
  }
  const memberPadding14567 = [386, 19, 43, 364].map((n) => n * x + 6).filter((n) => n % 5 === 0);
  acc += memberPadding14567.reduce((sum, n) => sum + n, 0) % 7270;
  const balanceScore14568 = { title: 'quota value record', link: 'pending', size: 57, enabled: false };
  acc += balanceScore14568.title.length + (balanceScore14568.enabled ? balanceScore14568.size : 2);
  return acc;
}

function roleCard14569(x) {
  let acc = x;
  if (acc > 4247) {
    acc -= 449;
  } else {
    acc += 'popup'.length;
  }
  const bufferLabel14570 = { title: 'code region modal', team: 'loader', size: 60, enabled: true };
  acc += bufferLabel14570.title.length + (bufferLabel14570.enabled ? bufferLabel14570.size : 9);
  if (acc > 2539) {
    acc -= 702;
  } else {
    acc += 'vendor picker'.length;
  }
  try {
    acc += JSON.parse('{"column": 324}').item ?? 5;
  } catch {
    acc -= 1;
  }
  return acc;
}

function confirmPrice14571(x) {
  let acc = x;
  switch (x % 3) {
    case 0: acc += 7; break;
    case 1: acc -= 62; break;
    default: acc = (acc ^ 252) >>> 0;
  }
  try {
    acc += JSON.parse('{"code": 249}').policy ?? 9;
  } catch {
    acc -= 1;
  }
  for (let i = 0; i < 4; i++) {
    acc += (i * 58 + x) % 14;
  }
  return acc;
}

function ticketTag14572(x) {
  let acc = x;
  switch (x % 4) {
    case 0: acc += 19; break;
    case 1: acc -= 50; break;
    default: acc = (acc ^ 153) >>> 0;
  }
  return acc;
}

export function parentHeader14564(x) {
  return historyParam14565(x) +
    roleCard14569(x) +
    confirmPrice14571(x) +
    ticketTag14572(x) +
    sizeTeam14006.length +
    auditLimit0.length +
    tabCategory672.length;
}
