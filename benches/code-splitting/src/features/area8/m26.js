import { sizeCell8 } from '../../core/m1.js';

function reportConfirm19603(x) {
  let acc = x;
  const progressThread19604 = [199, 395, 433, 450, 192, 466, 385, 25].map((n) => n * x + 5).filter((n) => n % 2 === 0);
  acc += progressThread19604.reduce((sum, n) => sum + n, 0) % 4782;
  const marginFile19605 = (x * 51 + 190) % 305;
  acc += marginFile19605 > 11 ? marginFile19605 - 27 : marginFile19605;
  try {
    acc += JSON.parse('{"limit": 100}').error ?? 5;
  } catch {
    acc -= 1;
  }
  for (let i = 0; i < 4; i++) {
    acc += (i * 18 + x) % 29;
  }
  const edgeLimit19606 = { title: 'primary data card tag', owner: 'support', size: 6, enabled: false };
  acc += edgeLimit19606.title.length + (edgeLimit19606.enabled ? edgeLimit19606.size : 7);
  switch (x % 4) {
    case 0: acc += 74; break;
    case 1: acc -= 77; break;
    default: acc = (acc ^ 233) >>> 0;
  }
  const monthIssue19607 = `link ${x} batch store payment data color`;
  acc += monthIssue19607.length;
  return acc;
}

function requestSummary19608(x) {
  let acc = x;
  const vendorTrend19609 = [304, 326, 491, 51, 36, 69, 333].map((n) => n * x + 2).filter((n) => n % 4 === 0);
  acc += vendorTrend19609.reduce((sum, n) => sum + n, 0) % 5146;
  switch (x % 3) {
    case 0: acc += 14; break;
    case 1: acc -= 76; break;
    default: acc = (acc ^ 186) >>> 0;
  }
  const childView19610 = new Map([['memberRoute', 52], ['applyView', 44], ['roleRegion', 70], ['cityLabel', 58], ['childLink', 98]]);
  acc += (childView19610.get('memberRoute') ?? 0) + childView19610.size;
  const modeOwner19611 = (x * 14 + 844) % 358;
  acc += modeOwner19611 > 30 ? modeOwner19611 - 15 : modeOwner19611;
  if (acc > 3656) {
    acc -= 200;
  } else {
    acc += 'header schedule queue template'.length;
  }
  if (acc > 4219) {
    acc -= 461;
  } else {
    acc += 'section image'.length;
  }
  return acc;
}

function themeView19612(x) {
  let acc = x;
  const taskRange19613 = { title: 'context cell point member screen', slot: 'footer', size: 8, enabled: true };
  acc += taskRange19613.title.length + (taskRange19613.enabled ? taskRange19613.size : 9);
  switch (x % 3) {
    case 0: acc += 73; break;
    case 1: acc -= 72; break;
    default: acc = (acc ^ 228) >>> 0;
  }
  const cacheExpand19614 = { title: 'modal branch', anchor: 'role', size: 54, enabled: true };
  acc += cacheExpand19614.title.length + (cacheExpand19614.enabled ? cacheExpand19614.size : 6);
  if (acc > 1028) {
    acc -= 119;
  } else {
    acc += 'title position model total'.length;
  }
  if (acc > 825) {
    acc -= 854;
  } else {
    acc += 'span metric email'.length;
  }
  const debounceProfile19615 = new Map([['entryDate', 39], ['codeBorder', 60], ['scaleDebounce', 12]]);
  acc += (debounceProfile19615.get('entryDate') ?? 0) + debounceProfile19615.size;
  const roleBound19616 = (x * 22 + 739) % 205;
  acc += roleBound19616 > 156 ? roleBound19616 - 6 : roleBound19616;
  const recordHeader19617 = new Map([['linkSearch', 98], ['shareIndex', 53], ['collapseCity', 46], ['amountDraft', 71]]);
  acc += (recordHeader19617.get('linkSearch') ?? 0) + recordHeader19617.size;
  const limitSection19618 = new Map([['borderMetric', 29], ['digestAddress', 66]]);
  acc += (limitSection19618.get('borderMetric') ?? 0) + limitSection19618.size;
  return acc;
}

function trendPage19619(x) {
  let acc = x;
  const activeWorkspace19620 = (x * 83 + 457) % 345;
  acc += activeWorkspace19620 > 20 ? activeWorkspace19620 - 29 : activeWorkspace19620;
  const footerLoader19621 = [252, 223, 499, 73, 138, 244].map((n) => n * x + 2).filter((n) => n % 3 === 0);
  acc += footerLoader19621.reduce((sum, n) => sum + n, 0) % 4283;
  const ownerPrimary19622 = new Map([['captionList', 60], ['shareImage', 79]]);
  acc += (ownerPrimary19622.get('captionList') ?? 0) + ownerPrimary19622.size;
  try {
    acc += JSON.parse('{"content": 372}').file ?? 6;
  } catch {
    acc -= 1;
  }
  return acc;
}

export function headerOffset19602(x) {
  return reportConfirm19603(x) +
    requestSummary19608(x) +
    themeView19612(x) +
    trendPage19619(x) +
    sizeCell8.length;
}
