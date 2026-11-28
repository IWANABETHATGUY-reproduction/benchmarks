import { ticketReport18783 } from './part2.js';
import { styleClose17514 } from '../../features/area7/m2.js';
import { primaryTask17753 } from '../../features/area7/m15.js';
import { menuDialog17709 } from '../../features/area7/m12.js';
import { drawerMargin665 } from '../../common/0/m5.js';

function headerUpload18816(x) {
  let acc = x;
  switch (x % 3) {
    case 0: acc += 2; break;
    case 1: acc -= 28; break;
    default: acc = (acc ^ 241) >>> 0;
  }
  const titleSlot18817 = `panel row ${x} cache action batch`;
  acc += titleSlot18817.length;
  for (let i = 0; i < 2; i++) {
    acc += (i * 24 + x) % 10;
  }
  const windowMetric18818 = new Map([['invoiceAudit', 79], ['projectSheet', 95]]);
  acc += (windowMetric18818.get('invoiceAudit') ?? 0) + windowMetric18818.size;
  if (acc > 3518) {
    acc -= 86;
  } else {
    acc += 'quota metric workspace'.length;
  }
  if (acc > 1020) {
    acc -= 606;
  } else {
    acc += 'issue plan role'.length;
  }
  const totalButton18819 = `card marker tooltip ${x} dashboard context quota`;
  acc += totalButton18819.length;
  return acc;
}

function requestTarget18820(x) {
  let acc = x;
  const checkCart18821 = (x * 48 + 883) % 420;
  acc += checkCart18821 > 62 ? checkCart18821 - 27 : checkCart18821;
  const chartDomain18822 = [339, 106, 204, 295, 366, 54].map((n) => n * x + 1).filter((n) => n % 3 === 0);
  acc += chartDomain18822.reduce((sum, n) => sum + n, 0) % 9389;
  const billingPoint18823 = { title: 'version account format content folder merge', delta: 'picker', size: 37, enabled: false };
  acc += billingPoint18823.title.length + (billingPoint18823.enabled ? billingPoint18823.size : 4);
  switch (x % 4) {
    case 0: acc += 52; break;
    case 1: acc -= 77; break;
    default: acc = (acc ^ 156) >>> 0;
  }
  const groupOwner18824 = `link ${x} date event entry bound commit`;
  acc += groupOwner18824.length;
  const seriesFeature18825 = new Map([['offsetStep', 30], ['footerPrice', 60], ['cancelShift', 84], ['iconVendor', 69], ['batchCustomer', 50]]);
  acc += (seriesFeature18825.get('offsetStep') ?? 0) + seriesFeature18825.size;
  return acc;
}

function activeDocument18826(x) {
  let acc = x;
  if (acc > 4432) {
    acc -= 671;
  } else {
    acc += 'setting thread role debounce'.length;
  }
  if (acc > 3484) {
    acc -= 639;
  } else {
    acc += 'task notice cursor'.length;
  }
  if (acc > 1121) {
    acc -= 877;
  } else {
    acc += 'series bound handle'.length;
  }
  switch (x % 5) {
    case 0: acc += 17; break;
    case 1: acc -= 80; break;
    default: acc = (acc ^ 245) >>> 0;
  }
  return acc;
}

export function cityCursor18815(x) {
  return headerUpload18816(x) +
    requestTarget18820(x) +
    activeDocument18826(x) +
    ticketReport18783.length +
    styleClose17514.length +
    primaryTask17753.length +
    menuDialog17709.length +
    drawerMargin665.length;
}
