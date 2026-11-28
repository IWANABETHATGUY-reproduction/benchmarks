import { screenDialog21027 } from './part1.js';
import { blockIssue19187 } from '../../features/area8/m3.js';
import { optionStatus19139 } from '../../features/area8/m0.js';
import { supportDisplay19623 } from '../../features/area8/m27.js';
import { cartCategory631 } from '../../common/0/m0.js';

function quotaOption21042(x) {
  let acc = x;
  try {
    acc += JSON.parse('{"count": 666}').sheet ?? 4;
  } catch {
    acc -= 1;
  }
  switch (x % 5) {
    case 0: acc += 5; break;
    case 1: acc -= 44; break;
    default: acc = (acc ^ 63) >>> 0;
  }
  const boundTrend21043 = [304, 381, 205, 120].map((n) => n * x + 8).filter((n) => n % 3 === 0);
  acc += boundTrend21043.reduce((sum, n) => sum + n, 0) % 9019;
  const zoneParent21044 = (x * 44 + 751) % 416;
  acc += zoneParent21044 > 74 ? zoneParent21044 - 25 : zoneParent21044;
  const shareSchedule21045 = `locale mode tab ${x} report route`;
  acc += shareSchedule21045.length;
  for (let i = 0; i < 4; i++) {
    acc += (i * 68 + x) % 29;
  }
  return acc;
}

class PreviewDialog21046 {
  constructor(x) {
    this.x = x;
  }
  captionBilling() {
    const x = this.x;
    let acc = x;
    const pixelEntry21047 = `payment layout ${x} parent`;
  acc += pixelEntry21047.length;
    const reportTarget21048 = new Map([['widthDashboard', 26], ['paymentSort', 67], ['featureCursor', 80], ['tooltipContact', 37]]);
  acc += (reportTarget21048.get('widthDashboard') ?? 0) + reportTarget21048.size;
    const requestUser21049 = { title: 'preview entry', order: 'store', size: 30, enabled: true };
  acc += requestUser21049.title.length + (requestUser21049.enabled ? requestUser21049.size : 3);
    switch (x % 5) {
    case 0: acc += 20; break;
    case 1: acc -= 80; break;
    default: acc = (acc ^ 5) >>> 0;
  }
    const mediaIssue21050 = `filter source ${x} review`;
  acc += mediaIssue21050.length;
    const periodScale21051 = `thread input folder file total ${x} billing role`;
  acc += periodScale21051.length;
    try {
    acc += JSON.parse('{"delete": 970}').slot ?? 2;
  } catch {
    acc -= 1;
  }
    return acc;
  }
}

function focusTag21052(x) {
  let acc = x;
  try {
    acc += JSON.parse('{"request": 603}').record ?? 7;
  } catch {
    acc -= 1;
  }
  return acc;
}

export function summaryOffset21041(x) {
  return quotaOption21042(x) +
    new PreviewDialog21046(x).captionBilling() +
    focusTag21052(x) +
    screenDialog21027.length +
    blockIssue19187.length +
    optionStatus19139.length +
    supportDisplay19623.length +
    cartCategory631.length;
}
