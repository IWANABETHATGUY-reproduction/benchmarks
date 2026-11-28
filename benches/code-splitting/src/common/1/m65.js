import { calendarDate560 } from '../../core/m37.js';
import { auditLimit0 } from '../../core/m0.js';
import { dataRegion858 } from '../0/m18.js';

class TeamCheck1498 {
  constructor(x) {
    this.x = x;
  }
  cartDelta() {
    const x = this.x;
    let acc = x;
    const statusTarget1499 = `target primary theme branch ${x} store field param option`;
  acc += statusTarget1499.length;
    const issueChannel1500 = new Map([['linkBilling', 93], ['assetOffset', 14], ['popupDelta', 48], ['roleCalendar', 47], ['scoreData', 40]]);
  acc += (issueChannel1500.get('linkBilling') ?? 0) + issueChannel1500.size;
    const heightPadding1501 = new Map([['progressPeriod', 20], ['paymentTheme', 49]]);
  acc += (heightPadding1501.get('progressPeriod') ?? 0) + heightPadding1501.size;
    if (acc > 3303) {
    acc -= 627;
  } else {
    acc += 'code'.length;
  }
    return acc;
  }
}

export function summaryFormat1497(x) {
  return new TeamCheck1498(x).cartDelta() +
    calendarDate560.length +
    auditLimit0.length +
    dataRegion858.length;
}
