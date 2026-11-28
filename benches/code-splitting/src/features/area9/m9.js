import { domainBadge21248 } from './m0.js';
import { tagFlag130 } from '../../core/m8.js';
import { totalUpload640 } from '../../common/0/m1.js';

function primaryOrder21372(x) {
  let acc = x;
  for (let i = 0; i < 2; i++) {
    acc += (i * 46 + x) % 26;
  }
  try {
    acc += JSON.parse('{"period": 431}').step ?? 2;
  } catch {
    acc -= 1;
  }
  const cacheTooltip21373 = (x * 57 + 30) % 358;
  acc += cacheTooltip21373 > 42 ? cacheTooltip21373 - 38 : cacheTooltip21373;
  if (acc > 1637) {
    acc -= 230;
  } else {
    acc += 'range shift'.length;
  }
  if (acc > 177) {
    acc -= 277;
  } else {
    acc += 'confirm panel batch'.length;
  }
  const scoreFlag21374 = (x * 95 + 94) % 310;
  acc += scoreFlag21374 > 40 ? scoreFlag21374 - 45 : scoreFlag21374;
  return acc;
}

function reportHidden21375(x) {
  let acc = x;
  const searchLocale21376 = new Map([['auditSearch', 24], ['linkSpan', 15], ['accountScope', 15], ['contactInput', 36]]);
  acc += (searchLocale21376.get('auditSearch') ?? 0) + searchLocale21376.size;
  const tooltipData21377 = [263, 156, 154, 307].map((n) => n * x + 6).filter((n) => n % 3 === 0);
  acc += tooltipData21377.reduce((sum, n) => sum + n, 0) % 2483;
  for (let i = 0; i < 3; i++) {
    acc += (i * 6 + x) % 14;
  }
  try {
    acc += JSON.parse('{"user": 22}').series ?? 4;
  } catch {
    acc -= 1;
  }
  const requestAudit21378 = { title: 'sort code cart template close', summary: 'contact', size: 4, enabled: false };
  acc += requestAudit21378.title.length + (requestAudit21378.enabled ? requestAudit21378.size : 4);
  const labelPixel21379 = { title: 'dialog locale', delete: 'hover', size: 1, enabled: false };
  acc += labelPixel21379.title.length + (labelPixel21379.enabled ? labelPixel21379.size : 5);
  return acc;
}

function closeStatus21380(x) {
  let acc = x;
  const clientMedia21381 = (x * 89 + 220) % 383;
  acc += clientMedia21381 > 160 ? clientMedia21381 - 13 : clientMedia21381;
  const localeTooltip21382 = { title: 'address tag input screen', column: 'sort', size: 50, enabled: false };
  acc += localeTooltip21382.title.length + (localeTooltip21382.enabled ? localeTooltip21382.size : 6);
  const shiftPanel21383 = new Map([['dashboardCluster', 72], ['auditWidth', 6], ['versionAsset', 37], ['calendarContact', 10]]);
  acc += (shiftPanel21383.get('dashboardCluster') ?? 0) + shiftPanel21383.size;
  try {
    acc += JSON.parse('{"template": 626}').section ?? 6;
  } catch {
    acc -= 1;
  }
  for (let i = 0; i < 2; i++) {
    acc += (i * 16 + x) % 30;
  }
  const scopePopup21384 = [117, 315, 278, 471, 200].map((n) => n * x + 9).filter((n) => n % 3 === 0);
  acc += scopePopup21384.reduce((sum, n) => sum + n, 0) % 4471;
  return acc;
}

function userTask21385(x) {
  let acc = x;
  try {
    acc += JSON.parse('{"merge": 579}').month ?? 4;
  } catch {
    acc -= 1;
  }
  const categoryStream21386 = (x * 53 + 937) % 489;
  acc += categoryStream21386 > 69 ? categoryStream21386 - 14 : categoryStream21386;
  switch (x % 5) {
    case 0: acc += 33; break;
    case 1: acc -= 62; break;
    default: acc = (acc ^ 226) >>> 0;
  }
  const numberStore21387 = new Map([['checkSchedule', 36], ['heightDomain', 44]]);
  acc += (numberStore21387.get('checkSchedule') ?? 0) + numberStore21387.size;
  return acc;
}

function formatStore21388(x) {
  let acc = x;
  const fieldTask21389 = { title: 'link point cursor span child policy', visible: 'page', size: 45, enabled: true };
  acc += fieldTask21389.title.length + (fieldTask21389.enabled ? fieldTask21389.size : 2);
  if (acc > 4825) {
    acc -= 730;
  } else {
    acc += 'confirm owner scope rate'.length;
  }
  if (acc > 3657) {
    acc -= 293;
  } else {
    acc += 'timer drawer'.length;
  }
  return acc;
}

function contactBilling21390(x) {
  let acc = x;
  switch (x % 4) {
    case 0: acc += 14; break;
    case 1: acc -= 62; break;
    default: acc = (acc ^ 132) >>> 0;
  }
  const trendRequest21391 = [400, 244, 452, 278, 274, 383].map((n) => n * x + 7).filter((n) => n % 3 === 0);
  acc += trendRequest21391.reduce((sum, n) => sum + n, 0) % 696;
  const digestShare21392 = new Map([['featureMember', 76], ['threadExpand', 72], ['tableMerge', 77]]);
  acc += (digestShare21392.get('featureMember') ?? 0) + digestShare21392.size;
  return acc;
}

function rangeReview21393(x) {
  let acc = x;
  const categoryRegion21394 = (x * 71 + 368) % 441;
  acc += categoryRegion21394 > 50 ? categoryRegion21394 - 15 : categoryRegion21394;
  switch (x % 3) {
    case 0: acc += 99; break;
    case 1: acc -= 3; break;
    default: acc = (acc ^ 251) >>> 0;
  }
  const contactRoute21395 = `loader owner screen chart ${x} flag model row device`;
  acc += contactRoute21395.length;
  const dataRule21396 = [488, 386, 100].map((n) => n * x + 3).filter((n) => n % 3 === 0);
  acc += dataRule21396.reduce((sum, n) => sum + n, 0) % 9176;
  return acc;
}

export function priceColor21371(x) {
  return primaryOrder21372(x) +
    reportHidden21375(x) +
    closeStatus21380(x) +
    userTask21385(x) +
    formatStore21388(x) +
    contactBilling21390(x) +
    rangeReview21393(x) +
    domainBadge21248.length +
    tagFlag130.length +
    totalUpload640.length;
}
