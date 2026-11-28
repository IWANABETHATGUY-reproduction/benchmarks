import { commentBound26632 } from './m9.js';
import { auditLimit0 } from '../../core/m0.js';

function cancelZone27060(x) {
  let acc = x;
  const bufferShift27061 = new Map([['bannerOrder', 14], ['deleteFolder', 47]]);
  acc += (bufferShift27061.get('bannerOrder') ?? 0) + bufferShift27061.size;
  if (acc > 4533) {
    acc -= 141;
  } else {
    acc += 'delta'.length;
  }
  try {
    acc += JSON.parse('{"error": 73}').row ?? 9;
  } catch {
    acc -= 1;
  }
  for (let i = 0; i < 2; i++) {
    acc += (i * 61 + x) % 9;
  }
  for (let i = 0; i < 3; i++) {
    acc += (i * 35 + x) % 12;
  }
  const categoryBilling27062 = `step ${x} review select email share model`;
  acc += categoryBilling27062.length;
  return acc;
}

function pointAnchor27063(x) {
  let acc = x;
  const priceHidden27064 = (x * 21 + 517) % 44;
  acc += priceHidden27064 > 146 ? priceHidden27064 - 16 : priceHidden27064;
  try {
    acc += JSON.parse('{"order": 926}').input ?? 5;
  } catch {
    acc -= 1;
  }
  for (let i = 0; i < 3; i++) {
    acc += (i * 53 + x) % 23;
  }
  const handleValue27065 = `collapse header scope ${x} padding commit number`;
  acc += handleValue27065.length;
  const tagPadding27066 = new Map([['shadowProject', 96], ['vendorPrimary', 23], ['scoreRegion', 26]]);
  acc += (tagPadding27066.get('shadowProject') ?? 0) + tagPadding27066.size;
  return acc;
}

function anchorMetric27067(x) {
  let acc = x;
  const tableClient27068 = new Map([['modelTarget', 70], ['tokenDialog', 3], ['settingConfig', 45], ['modeMetric', 11], ['edgePayment', 90]]);
  acc += (tableClient27068.get('modelTarget') ?? 0) + tableClient27068.size;
  try {
    acc += JSON.parse('{"group": 983}').plan ?? 9;
  } catch {
    acc -= 1;
  }
  const blockCommit27069 = [439, 42, 192, 3, 224, 480, 163, 153].map((n) => n * x + 4).filter((n) => n % 5 === 0);
  acc += blockCommit27069.reduce((sum, n) => sum + n, 0) % 8651;
  return acc;
}

export function domainChild27059(x) {
  return cancelZone27060(x) +
    pointAnchor27063(x) +
    anchorMetric27067(x) +
    commentBound26632.length +
    auditLimit0.length;
}
