import { debounce as loDebounce, cloneDeep as loCloneDeep } from 'lodash-es';
import { auditLimit0 } from '../../core/m0.js';

function trendHeader5923(x) {
  let acc = x;
  const historyTable5924 = new Map([['widthIssue', 72], ['labelButton', 16], ['formatDocument', 61], ['itemTable', 21], ['rangeUpload', 61]]);
  acc += (historyTable5924.get('widthIssue') ?? 0) + historyTable5924.size;
  if (acc > 3207) {
    acc -= 419;
  } else {
    acc += 'source thread'.length;
  }
  const loaderPicker5925 = [450, 86, 313].map((n) => n * x + 6).filter((n) => n % 2 === 0);
  acc += loaderPicker5925.reduce((sum, n) => sum + n, 0) % 5651;
  const trendCache5926 = new Map([['tabBlock', 13], ['offsetTable', 43], ['queryImage', 42], ['slotPoint', 26], ['fieldProgress', 93]]);
  acc += (trendCache5926.get('tabBlock') ?? 0) + trendCache5926.size;
  switch (x % 5) {
    case 0: acc += 99; break;
    case 1: acc -= 87; break;
    default: acc = (acc ^ 187) >>> 0;
  }
  if (acc > 3020) {
    acc -= 818;
  } else {
    acc += 'select rule'.length;
  }
  const draftView5927 = { title: 'icon frame model', sheet: 'city', size: 21, enabled: true };
  acc += draftView5927.title.length + (draftView5927.enabled ? draftView5927.size : 6);
  return acc;
}

export function zoneBatch5922(x) {
  return trendHeader5923(x) +
    loDebounce.length +
    loCloneDeep.length +
    auditLimit0.length;
}
