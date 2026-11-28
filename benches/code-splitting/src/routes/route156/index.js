import { streamSearch28951 } from './part0.js';
import { confirmSlot53 } from '../../core/m3.js';
import { cursorToken87 } from '../../core/m5.js';

function limitConfig28975(x) {
  let acc = x;
  for (let i = 0; i < 3; i++) {
    acc += (i * 12 + x) % 20;
  }
  const rowDashboard28976 = (x * 27 + 638) % 62;
  acc += rowDashboard28976 > 38 ? rowDashboard28976 - 5 : rowDashboard28976;
  const dashboardParent28977 = new Map([['tagPlan', 93], ['imageProgress', 75], ['selectAddress', 20], ['exportSummary', 6], ['trendData', 8]]);
  acc += (dashboardParent28977.get('tagPlan') ?? 0) + dashboardParent28977.size;
  switch (x % 3) {
    case 0: acc += 44; break;
    case 1: acc -= 37; break;
    default: acc = (acc ^ 38) >>> 0;
  }
  const panelSession28978 = { title: 'label delete address folder detail', focus: 'offset', size: 3, enabled: false };
  acc += panelSession28978.title.length + (panelSession28978.enabled ? panelSession28978.size : 2);
  return acc;
}

class HeaderIcon28979 {
  constructor(x) {
    this.x = x;
  }
  numberLabel() {
    const x = this.x;
    let acc = x;
    const emailColor28980 = `source picker dashboard code ${x} workspace member`;
  acc += emailColor28980.length;
    const previewScreen28981 = [141, 238, 351].map((n) => n * x + 2).filter((n) => n % 2 === 0);
  acc += previewScreen28981.reduce((sum, n) => sum + n, 0) % 6580;
    try {
    acc += JSON.parse('{"customer": 936}').format ?? 3;
  } catch {
    acc -= 1;
  }
    return acc;
  }
}

export function accountQuota28974(x) {
  return limitConfig28975(x) +
    new HeaderIcon28979(x).numberLabel() +
    streamSearch28951.length +
    confirmSlot53.length +
    cursorToken87.length;
}

export const loadDetails = () => import('./details.js');

export default function render(x) {
  return accountQuota28974(x);
}
