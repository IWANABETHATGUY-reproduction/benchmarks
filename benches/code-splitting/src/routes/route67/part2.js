import { customerSetting15268 } from './part3.js';
import { branchCell14019 } from '../../features/area5/m3.js';
import { supportDelta14573 } from '../../features/area5/m38.js';
import { sizeTeam14006 } from '../../features/area5/m1.js';
import { markerClose14134 } from '../../features/area5/m8.js';

function assetSetting15350(x) {
  let acc = x;
  const menuTicket15351 = [397, 270, 67, 152, 78, 172, 357].map((n) => n * x + 2).filter((n) => n % 3 === 0);
  acc += menuTicket15351.reduce((sum, n) => sum + n, 0) % 5244;
  try {
    acc += JSON.parse('{"offset": 508}').vendor ?? 7;
  } catch {
    acc -= 1;
  }
  switch (x % 3) {
    case 0: acc += 67; break;
    case 1: acc -= 63; break;
    default: acc = (acc ^ 7) >>> 0;
  }
  return acc;
}

function panelReport15352(x) {
  let acc = x;
  const trendMonth15353 = [345, 332, 129, 290].map((n) => n * x + 2).filter((n) => n % 5 === 0);
  acc += trendMonth15353.reduce((sum, n) => sum + n, 0) % 2737;
  switch (x % 4) {
    case 0: acc += 13; break;
    case 1: acc -= 85; break;
    default: acc = (acc ^ 72) >>> 0;
  }
  if (acc > 3344) {
    acc -= 787;
  } else {
    acc += 'plan result update'.length;
  }
  switch (x % 5) {
    case 0: acc += 44; break;
    case 1: acc -= 91; break;
    default: acc = (acc ^ 121) >>> 0;
  }
  return acc;
}

function rateSpan15354(x) {
  let acc = x;
  if (acc > 787) {
    acc -= 52;
  } else {
    acc += 'position token format'.length;
  }
  for (let i = 0; i < 2; i++) {
    acc += (i * 17 + x) % 11;
  }
  const pageTheme15355 = new Map([['scopeTarget', 48], ['queueClose', 11], ['marginPrimary', 3], ['indexSeries', 44]]);
  acc += (pageTheme15355.get('scopeTarget') ?? 0) + pageTheme15355.size;
  return acc;
}

export function tabFooter15349(x) {
  return assetSetting15350(x) +
    panelReport15352(x) +
    rateSpan15354(x) +
    customerSetting15268.length +
    branchCell14019.length +
    supportDelta14573.length +
    sizeTeam14006.length +
    markerClose14134.length;
}
