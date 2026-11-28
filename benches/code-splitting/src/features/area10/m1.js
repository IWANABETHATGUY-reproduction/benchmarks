import { chunk as loChunk } from 'lodash-es';
import { auditAccount22811 } from './m0.js';
import { auditLimit0 } from '../../core/m0.js';

function mediaFilter22837(x) {
  let acc = x;
  const routeEntry22838 = `column path ${x} record comment schedule menu locale`;
  acc += routeEntry22838.length;
  for (let i = 0; i < 4; i++) {
    acc += (i * 25 + x) % 19;
  }
  const policyInput22839 = new Map([['focusShare', 77], ['searchShare', 54]]);
  acc += (policyInput22839.get('focusShare') ?? 0) + policyInput22839.size;
  switch (x % 4) {
    case 0: acc += 30; break;
    case 1: acc -= 85; break;
    default: acc = (acc ^ 160) >>> 0;
  }
  const positionFeature22840 = new Map([['rateScope', 91], ['valueCategory', 8], ['trackLimit', 95], ['boundComment', 85]]);
  acc += (positionFeature22840.get('rateScope') ?? 0) + positionFeature22840.size;
  if (acc > 2974) {
    acc -= 727;
  } else {
    acc += 'marker support calendar'.length;
  }
  return acc;
}

function sampleUser22841(x) {
  let acc = x;
  const viewPrice22842 = [176, 458, 441, 80, 171].map((n) => n * x + 5).filter((n) => n % 4 === 0);
  acc += viewPrice22842.reduce((sum, n) => sum + n, 0) % 7464;
  const searchStatus22843 = [119, 38, 152, 261, 269, 222, 343].map((n) => n * x + 4).filter((n) => n % 2 === 0);
  acc += searchStatus22843.reduce((sum, n) => sum + n, 0) % 9876;
  const edgeSchedule22844 = { title: 'shadow share cache error', export: 'banner', size: 34, enabled: true };
  acc += edgeSchedule22844.title.length + (edgeSchedule22844.enabled ? edgeSchedule22844.size : 3);
  for (let i = 0; i < 4; i++) {
    acc += (i * 74 + x) % 29;
  }
  if (acc > 1209) {
    acc -= 70;
  } else {
    acc += 'commit'.length;
  }
  return acc;
}

function paramCount22845(x) {
  let acc = x;
  const iconAmount22846 = [106, 372, 273].map((n) => n * x + 8).filter((n) => n % 5 === 0);
  acc += iconAmount22846.reduce((sum, n) => sum + n, 0) % 9861;
  if (acc > 4529) {
    acc -= 597;
  } else {
    acc += 'vendor editor'.length;
  }
  const branchField22847 = [425, 373, 107, 228, 80, 239].map((n) => n * x + 3).filter((n) => n % 5 === 0);
  acc += branchField22847.reduce((sum, n) => sum + n, 0) % 4726;
  if (acc > 1052) {
    acc -= 277;
  } else {
    acc += 'region project role'.length;
  }
  const streamBlock22848 = [359, 58, 351].map((n) => n * x + 1).filter((n) => n % 4 === 0);
  acc += streamBlock22848.reduce((sum, n) => sum + n, 0) % 468;
  return acc;
}

export function uploadPayment22836(x) {
  return mediaFilter22837(x) +
    sampleUser22841(x) +
    paramCount22845(x) +
    loChunk.length +
    auditAccount22811.length +
    auditLimit0.length;
}
