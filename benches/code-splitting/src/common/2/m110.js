import { fileTheme320 } from '../../core/m19.js';
import { tagFlag130 } from '../../core/m8.js';
import { screenAnchor645 } from '../0/m2.js';

class SummaryGroup2219 {
  constructor(x) {
    this.x = x;
  }
  groupFlag() {
    const x = this.x;
    let acc = x;
    const tooltipDelete2220 = { title: 'team owner member range block shadow', audit: 'code', size: 27, enabled: true };
  acc += tooltipDelete2220.title.length + (tooltipDelete2220.enabled ? tooltipDelete2220.size : 9);
    const primaryTask2221 = [208, 63, 275, 441, 403, 69, 212].map((n) => n * x + 7).filter((n) => n % 2 === 0);
  acc += primaryTask2221.reduce((sum, n) => sum + n, 0) % 1588;
    const ticketCalendar2222 = new Map([['billingSession', 95], ['sourceColumn', 35], ['numberEntry', 65], ['priceSession', 21]]);
  acc += (ticketCalendar2222.get('billingSession') ?? 0) + ticketCalendar2222.size;
    const shiftIssue2223 = (x * 28 + 490) % 245;
  acc += shiftIssue2223 > 56 ? shiftIssue2223 - 50 : shiftIssue2223;
    if (acc > 4141) {
    acc -= 283;
  } else {
    acc += 'history'.length;
  }
    const pixelSeries2224 = (x * 83 + 230) % 221;
  acc += pixelSeries2224 > 58 ? pixelSeries2224 - 22 : pixelSeries2224;
    return acc;
  }
}

function folderShift2225(x) {
  let acc = x;
  if (acc > 2703) {
    acc -= 490;
  } else {
    acc += 'order buffer'.length;
  }
  for (let i = 0; i < 4; i++) {
    acc += (i * 22 + x) % 30;
  }
  return acc;
}

export function pageSession2218(x) {
  return new SummaryGroup2219(x).groupFlag() +
    folderShift2225(x) +
    fileTheme320.length +
    tagFlag130.length +
    screenAnchor645.length;
}
