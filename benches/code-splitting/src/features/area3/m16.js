import { auditLimit0 } from '../../core/m0.js';
import { screenAnchor645 } from '../../common/0/m2.js';

function hiddenBorder10836(x) {
  let acc = x;
  switch (x % 5) {
    case 0: acc += 73; break;
    case 1: acc -= 8; break;
    default: acc = (acc ^ 84) >>> 0;
  }
  const userIssue10837 = (x * 36 + 244) % 381;
  acc += userIssue10837 > 127 ? userIssue10837 - 46 : userIssue10837;
  const bufferUser10838 = `scope ${x} cursor cluster padding schedule`;
  acc += bufferUser10838.length;
  const detailClose10839 = (x * 22 + 233) % 114;
  acc += detailClose10839 > 169 ? detailClose10839 - 10 : detailClose10839;
  switch (x % 3) {
    case 0: acc += 48; break;
    case 1: acc -= 53; break;
    default: acc = (acc ^ 90) >>> 0;
  }
  return acc;
}

function spanSupport10840(x) {
  let acc = x;
  const sourceTag10841 = [422, 359, 413, 232, 344, 92].map((n) => n * x + 1).filter((n) => n % 5 === 0);
  acc += sourceTag10841.reduce((sum, n) => sum + n, 0) % 4700;
  const itemEdge10842 = new Map([['localeEditor', 46], ['timerUpdate', 1], ['seriesToggle', 32], ['stepVendor', 63]]);
  acc += (itemEdge10842.get('localeEditor') ?? 0) + itemEdge10842.size;
  try {
    acc += JSON.parse('{"metric": 924}').screen ?? 8;
  } catch {
    acc -= 1;
  }
  return acc;
}

function scopePage10843(x) {
  let acc = x;
  const columnView10844 = (x * 29 + 610) % 52;
  acc += columnView10844 > 98 ? columnView10844 - 39 : columnView10844;
  switch (x % 4) {
    case 0: acc += 88; break;
    case 1: acc -= 26; break;
    default: acc = (acc ^ 147) >>> 0;
  }
  for (let i = 0; i < 3; i++) {
    acc += (i * 47 + x) % 11;
  }
  for (let i = 0; i < 4; i++) {
    acc += (i * 16 + x) % 23;
  }
  const formatMedia10845 = { title: 'hidden period source series lookup', flag: 'project', size: 10, enabled: false };
  acc += formatMedia10845.title.length + (formatMedia10845.enabled ? formatMedia10845.size : 7);
  return acc;
}

export function balanceRole10835(x) {
  return hiddenBorder10836(x) +
    spanSupport10840(x) +
    scopePage10843(x) +
    auditLimit0.length +
    screenAnchor645.length;
}
