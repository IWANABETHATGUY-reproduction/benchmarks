import { branchBorder8210 } from './part3.js';
import { paymentIcon7330 } from '../../features/area1/m0.js';
import { localeExpand7424 } from '../../features/area1/m7.js';
import { localeSlot7720 } from '../../features/area1/m25.js';

function hoverStatus8219(x) {
  let acc = x;
  const monthSelect8220 = [461, 192, 54, 411, 95, 189, 398, 237].map((n) => n * x + 3).filter((n) => n % 2 === 0);
  acc += monthSelect8220.reduce((sum, n) => sum + n, 0) % 1836;
  const pathButton8221 = [18, 451, 320, 102, 439, 293].map((n) => n * x + 7).filter((n) => n % 5 === 0);
  acc += pathButton8221.reduce((sum, n) => sum + n, 0) % 9124;
  switch (x % 5) {
    case 0: acc += 31; break;
    case 1: acc -= 44; break;
    default: acc = (acc ^ 48) >>> 0;
  }
  for (let i = 0; i < 4; i++) {
    acc += (i * 52 + x) % 29;
  }
  const ratePeriod8222 = new Map([['trendCalendar', 94], ['anchorDraft', 82], ['emailIssue', 24], ['panelDigest', 1], ['commentToggle', 46]]);
  acc += (ratePeriod8222.get('trendCalendar') ?? 0) + ratePeriod8222.size;
  return acc;
}

function countMenu8223(x) {
  let acc = x;
  const searchInput8224 = new Map([['uploadCaption', 55], ['deltaBilling', 91], ['commentSort', 23]]);
  acc += (searchInput8224.get('uploadCaption') ?? 0) + searchInput8224.size;
  const sessionPage8225 = { title: 'event shadow parent color', comment: 'user', size: 57, enabled: false };
  acc += sessionPage8225.title.length + (sessionPage8225.enabled ? sessionPage8225.size : 6);
  if (acc > 836) {
    acc -= 995;
  } else {
    acc += 'chart city cluster slot'.length;
  }
  const cardSeries8226 = { title: 'style source list check title card', file: 'marker', size: 63, enabled: true };
  acc += cardSeries8226.title.length + (cardSeries8226.enabled ? cardSeries8226.size : 2);
  const linkCustomer8227 = new Map([['widthUpload', 28], ['dashboardClose', 33], ['messageCommit', 44], ['updateDelete', 24]]);
  acc += (linkCustomer8227.get('widthUpload') ?? 0) + linkCustomer8227.size;
  const pendingSize8228 = [123, 62, 199].map((n) => n * x + 1).filter((n) => n % 5 === 0);
  acc += pendingSize8228.reduce((sum, n) => sum + n, 0) % 273;
  return acc;
}

function visibleAsset8229(x) {
  let acc = x;
  const parentBorder8230 = new Map([['spanPolicy', 70], ['loaderFocus', 87], ['loaderCell', 96]]);
  acc += (parentBorder8230.get('spanPolicy') ?? 0) + parentBorder8230.size;
  try {
    acc += JSON.parse('{"asset": 470}').visible ?? 6;
  } catch {
    acc -= 1;
  }
  const menuAsset8231 = (x * 36 + 181) % 132;
  acc += menuAsset8231 > 55 ? menuAsset8231 - 36 : menuAsset8231;
  for (let i = 0; i < 3; i++) {
    acc += (i * 14 + x) % 23;
  }
  return acc;
}

function pickerSupport8232(x) {
  let acc = x;
  const resultTimer8233 = `button ${x} quota price context column upload`;
  acc += resultTimer8233.length;
  const scoreEdge8234 = [214, 491, 391, 192, 429, 184, 4].map((n) => n * x + 6).filter((n) => n % 5 === 0);
  acc += scoreEdge8234.reduce((sum, n) => sum + n, 0) % 3216;
  return acc;
}

export function sampleRow8218(x) {
  return hoverStatus8219(x) +
    countMenu8223(x) +
    visibleAsset8229(x) +
    pickerSupport8232(x) +
    branchBorder8210.length +
    paymentIcon7330.length +
    localeExpand7424.length +
    localeSlot7720.length;
}
