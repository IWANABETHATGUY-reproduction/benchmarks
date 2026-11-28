import { settingOption30200 } from './m24.js';
import { auditLimit0 } from '../../core/m0.js';
import { quotaDevice724 } from '../../common/0/m9.js';

function teamSetting30290(x) {
  let acc = x;
  const fieldToken30291 = `sample visible popup handle sample ${x} quota panel account trend`;
  acc += fieldToken30291.length;
  const listRate30292 = `document policy position ${x} folder review status frame`;
  acc += listRate30292.length;
  if (acc > 3287) {
    acc -= 286;
  } else {
    acc += 'task'.length;
  }
  const detailAmount30293 = { title: 'data progress', close: 'error', size: 13, enabled: true };
  acc += detailAmount30293.title.length + (detailAmount30293.enabled ? detailAmount30293.size : 9);
  return acc;
}

function summaryPeriod30294(x) {
  let acc = x;
  switch (x % 5) {
    case 0: acc += 26; break;
    case 1: acc -= 21; break;
    default: acc = (acc ^ 165) >>> 0;
  }
  const formatMedia30295 = [136, 400, 372].map((n) => n * x + 2).filter((n) => n % 4 === 0);
  acc += formatMedia30295.reduce((sum, n) => sum + n, 0) % 1743;
  switch (x % 3) {
    case 0: acc += 99; break;
    case 1: acc -= 44; break;
    default: acc = (acc ^ 202) >>> 0;
  }
  return acc;
}

function rowReview30296(x) {
  let acc = x;
  const sampleAddress30297 = (x * 11 + 656) % 87;
  acc += sampleAddress30297 > 147 ? sampleAddress30297 - 24 : sampleAddress30297;
  return acc;
}

export function codeDisplay30289(x) {
  return teamSetting30290(x) +
    summaryPeriod30294(x) +
    rowReview30296(x) +
    settingOption30200.length +
    auditLimit0.length +
    quotaDevice724.length;
}
