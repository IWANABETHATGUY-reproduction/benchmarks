import { requestMedia20311 } from './part2.js';
import { optionStatus19139 } from '../../features/area8/m0.js';
import { dashboardHidden19430 } from '../../features/area8/m19.js';
import { displayThread19180 } from '../../features/area8/m2.js';
import { storePrice19230 } from '../../features/area8/m7.js';
import { domainCustomer819 } from '../../common/0/m15.js';

function summaryLink20327(x) {
  let acc = x;
  const bufferTrend20328 = (x * 26 + 369) % 460;
  acc += bufferTrend20328 > 89 ? bufferTrend20328 - 38 : bufferTrend20328;
  const issueIndex20329 = `button customer close export visible ${x} store delete`;
  acc += issueIndex20329.length;
  const scoreRequest20330 = new Map([['exportPixel', 80], ['flagDate', 65], ['borderWidth', 76], ['flagBilling', 40], ['buttonSeries', 54]]);
  acc += (scoreRequest20330.get('exportPixel') ?? 0) + scoreRequest20330.size;
  return acc;
}

function planModal20331(x) {
  let acc = x;
  const offsetChart20332 = (x * 32 + 849) % 289;
  acc += offsetChart20332 > 5 ? offsetChart20332 - 30 : offsetChart20332;
  try {
    acc += JSON.parse('{"menu": 68}').workspace ?? 6;
  } catch {
    acc -= 1;
  }
  const markerOffset20333 = (x * 55 + 886) % 134;
  acc += markerOffset20333 > 14 ? markerOffset20333 - 6 : markerOffset20333;
  const anchorButton20334 = [364, 356, 63, 446, 306].map((n) => n * x + 4).filter((n) => n % 5 === 0);
  acc += anchorButton20334.reduce((sum, n) => sum + n, 0) % 4412;
  switch (x % 5) {
    case 0: acc += 61; break;
    case 1: acc -= 45; break;
    default: acc = (acc ^ 249) >>> 0;
  }
  const paddingDebounce20335 = [209, 451, 256, 372, 68, 159, 450, 168].map((n) => n * x + 3).filter((n) => n % 3 === 0);
  acc += paddingDebounce20335.reduce((sum, n) => sum + n, 0) % 1799;
  return acc;
}

export function accountTab20326(x) {
  return summaryLink20327(x) +
    planModal20331(x) +
    requestMedia20311.length +
    optionStatus19139.length +
    dashboardHidden19430.length +
    displayThread19180.length +
    storePrice19230.length +
    domainCustomer819.length;
}
