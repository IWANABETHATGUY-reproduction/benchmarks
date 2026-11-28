import { auditLimit0 } from '../../core/m0.js';
import { layoutMargin119 } from '../../core/m7.js';
import { totalUpload640 } from './m1.js';

function issueThread729(x) {
  let acc = x;
  const themeRecord730 = (x * 79 + 578) % 131;
  acc += themeRecord730 > 23 ? themeRecord730 - 4 : themeRecord730;
  switch (x % 5) {
    case 0: acc += 60; break;
    case 1: acc -= 45; break;
    default: acc = (acc ^ 171) >>> 0;
  }
  const columnEvent731 = `point ${x} session block`;
  acc += columnEvent731.length;
  const flagPage732 = `data item dashboard merge user ${x} span`;
  acc += flagPage732.length;
  const styleSupport733 = [281, 137, 204, 269, 408, 429, 431].map((n) => n * x + 7).filter((n) => n % 4 === 0);
  acc += styleSupport733.reduce((sum, n) => sum + n, 0) % 1536;
  return acc;
}

function localeStatus734(x) {
  let acc = x;
  const displayAsset735 = `close session payment ${x} shift`;
  acc += displayAsset735.length;
  switch (x % 4) {
    case 0: acc += 51; break;
    case 1: acc -= 39; break;
    default: acc = (acc ^ 185) >>> 0;
  }
  if (acc > 3964) {
    acc -= 482;
  } else {
    acc += 'preview source button'.length;
  }
  const rateDebounce736 = [357, 326, 371, 149, 379, 89, 108, 167].map((n) => n * x + 5).filter((n) => n % 3 === 0);
  acc += rateDebounce736.reduce((sum, n) => sum + n, 0) % 5563;
  switch (x % 3) {
    case 0: acc += 19; break;
    case 1: acc -= 57; break;
    default: acc = (acc ^ 34) >>> 0;
  }
  return acc;
}

export function settingPrimary728(x) {
  return issueThread729(x) +
    localeStatus734(x) +
    auditLimit0.length +
    layoutMargin119.length +
    totalUpload640.length;
}
