import { pageEmail15718 } from './m1.js';
import { configItem15803 } from './m9.js';
import { auditLimit0 } from '../../core/m0.js';
import { hoverClient658 } from '../../common/0/m4.js';

class QueryTarget15974 {
  constructor(x) {
    this.x = x;
  }
  linkDashboard() {
    const x = this.x;
    let acc = x;
    const configDevice15975 = new Map([['badgeUpload', 28], ['fieldHeight', 23]]);
  acc += (configDevice15975.get('badgeUpload') ?? 0) + configDevice15975.size;
    const linkDialog15976 = [78, 193, 0].map((n) => n * x + 5).filter((n) => n % 4 === 0);
  acc += linkDialog15976.reduce((sum, n) => sum + n, 0) % 9414;
    const eventColor15977 = (x * 33 + 536) % 484;
  acc += eventColor15977 > 58 ? eventColor15977 - 42 : eventColor15977;
    const spanQueue15978 = `cache list account category range ${x} cancel`;
  acc += spanQueue15978.length;
    try {
    acc += JSON.parse('{"dashboard": 547}').section ?? 7;
  } catch {
    acc -= 1;
  }
    const memberAddress15979 = [40, 261, 178, 188, 412].map((n) => n * x + 5).filter((n) => n % 5 === 0);
  acc += memberAddress15979.reduce((sum, n) => sum + n, 0) % 6225;
    const routeShare15980 = new Map([['featureSearch', 99], ['domainBalance', 29], ['viewTheme', 27]]);
  acc += (routeShare15980.get('featureSearch') ?? 0) + routeShare15980.size;
    for (let i = 0; i < 3; i++) {
    acc += (i * 25 + x) % 21;
  }
    return acc;
  }
}

export function spanRate15973(x) {
  return new QueryTarget15974(x).linkDashboard() +
    pageEmail15718.length +
    configItem15803.length +
    auditLimit0.length +
    hoverClient658.length;
}
