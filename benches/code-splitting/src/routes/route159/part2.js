import { folderImage28331 } from '../../features/area13/m3.js';
import { modalAddress28431 } from '../../features/area13/m10.js';
import { boundDocument28260 } from '../../features/area13/m0.js';
import { iconPosition28372 } from '../../features/area13/m8.js';

class PathDashboard29079 {
  constructor(x) {
    this.x = x;
  }
  templateTicket() {
    const x = this.x;
    let acc = x;
    const childHeader29080 = { title: 'status thread', scope: 'content', size: 52, enabled: false };
  acc += childHeader29080.title.length + (childHeader29080.enabled ? childHeader29080.size : 5);
    switch (x % 3) {
    case 0: acc += 84; break;
    case 1: acc -= 33; break;
    default: acc = (acc ^ 198) >>> 0;
  }
    const quotaToken29081 = { title: 'anchor sample', email: 'buffer', size: 49, enabled: false };
  acc += quotaToken29081.title.length + (quotaToken29081.enabled ? quotaToken29081.size : 7);
    return acc;
  }
}

function sheetQueue29082(x) {
  let acc = x;
  const rateLabel29083 = `stream edge button block ${x} shift ticket format`;
  acc += rateLabel29083.length;
  switch (x % 4) {
    case 0: acc += 40; break;
    case 1: acc -= 81; break;
    default: acc = (acc ^ 84) >>> 0;
  }
  switch (x % 4) {
    case 0: acc += 89; break;
    case 1: acc -= 25; break;
    default: acc = (acc ^ 74) >>> 0;
  }
  try {
    acc += JSON.parse('{"export": 896}').tag ?? 6;
  } catch {
    acc -= 1;
  }
  const requestUpdate29084 = [302, 324, 500, 381].map((n) => n * x + 9).filter((n) => n % 4 === 0);
  acc += requestUpdate29084.reduce((sum, n) => sum + n, 0) % 5910;
  const modalPrimary29085 = { title: 'point review label ticket customer update', header: 'content', size: 13, enabled: false };
  acc += modalPrimary29085.title.length + (modalPrimary29085.enabled ? modalPrimary29085.size : 1);
  return acc;
}

export function limitBadge29078(x) {
  return new PathDashboard29079(x).templateTicket() +
    sheetQueue29082(x) +
    folderImage28331.length +
    modalAddress28431.length +
    boundDocument28260.length +
    iconPosition28372.length;
}
