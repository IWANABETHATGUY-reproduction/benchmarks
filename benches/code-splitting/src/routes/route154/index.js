import { debouncePopup28172 } from './part0.js';
import { scheduleEditor116 } from '../../core/m6.js';
import { sizeCell8 } from '../../core/m1.js';

function valueAccount28180(x) {
  let acc = x;
  switch (x % 5) {
    case 0: acc += 68; break;
    case 1: acc -= 47; break;
    default: acc = (acc ^ 127) >>> 0;
  }
  const clusterUpload28181 = `preview session ${x} format query option`;
  acc += clusterUpload28181.length;
  switch (x % 3) {
    case 0: acc += 15; break;
    case 1: acc -= 84; break;
    default: acc = (acc ^ 68) >>> 0;
  }
  const monthSupport28182 = new Map([['borderPending', 62], ['buttonAddress', 88], ['totalBilling', 69], ['tableIcon', 59], ['spanFile', 13]]);
  acc += (monthSupport28182.get('borderPending') ?? 0) + monthSupport28182.size;
  const updateMargin28183 = new Map([['ruleModal', 89], ['shiftToggle', 66]]);
  acc += (updateMargin28183.get('ruleModal') ?? 0) + updateMargin28183.size;
  switch (x % 5) {
    case 0: acc += 3; break;
    case 1: acc -= 76; break;
    default: acc = (acc ^ 199) >>> 0;
  }
  const periodEdge28184 = (x * 81 + 841) % 121;
  acc += periodEdge28184 > 171 ? periodEdge28184 - 2 : periodEdge28184;
  return acc;
}

function sampleTimer28185(x) {
  let acc = x;
  try {
    acc += JSON.parse('{"price": 419}').ticket ?? 6;
  } catch {
    acc -= 1;
  }
  const versionIcon28186 = (x * 18 + 164) % 54;
  acc += versionIcon28186 > 87 ? versionIcon28186 - 15 : versionIcon28186;
  return acc;
}

export function previewMonth28179(x) {
  return valueAccount28180(x) +
    sampleTimer28185(x) +
    debouncePopup28172.length +
    scheduleEditor116.length +
    sizeCell8.length;
}

export default function render(x) {
  return previewMonth28179(x);
}
