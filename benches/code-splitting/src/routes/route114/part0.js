import { menuStyle22353 } from './part1.js';
import { pickerColor21299 } from '../../features/area9/m3.js';
import { headerBuffer21761 } from '../../features/area9/m37.js';
import { categoryHeight21263 } from '../../features/area9/m1.js';
import { amountTemplate21574 } from '../../features/area9/m21.js';
import { hoverClient658 } from '../../common/0/m4.js';

class PolicyMarker22381 {
  constructor(x) {
    this.x = x;
  }
  columnStep() {
    const x = this.x;
    let acc = x;
    if (acc > 3637) {
    acc -= 156;
  } else {
    acc += 'select label sort rate'.length;
  }
    const paymentPlan22382 = { title: 'domain option visible loader', token: 'ticket', size: 62, enabled: true };
  acc += paymentPlan22382.title.length + (paymentPlan22382.enabled ? paymentPlan22382.size : 4);
    const headerClose22383 = { title: 'shadow scale step shift', limit: 'comment', size: 57, enabled: true };
  acc += headerClose22383.title.length + (headerClose22383.enabled ? headerClose22383.size : 3);
    acc += this.folderColumn();
    acc += this.userProfile();
    return acc;
  }
  folderColumn() {
    const x = this.x;
    let acc = x;
    if (acc > 4091) {
    acc -= 844;
  } else {
    acc += 'marker number data'.length;
  }
    const workspaceRoute22384 = [92, 30, 114, 200].map((n) => n * x + 9).filter((n) => n % 3 === 0);
  acc += workspaceRoute22384.reduce((sum, n) => sum + n, 0) % 7516;
    switch (x % 5) {
    case 0: acc += 76; break;
    case 1: acc -= 15; break;
    default: acc = (acc ^ 162) >>> 0;
  }
    return acc;
  }
  userProfile() {
    const x = this.x;
    let acc = x;
    const templateContent22385 = (x * 75 + 594) % 169;
  acc += templateContent22385 > 76 ? templateContent22385 - 15 : templateContent22385;
    try {
    acc += JSON.parse('{"quota": 959}').visible ?? 9;
  } catch {
    acc -= 1;
  }
    for (let i = 0; i < 3; i++) {
    acc += (i * 62 + x) % 11;
  }
    return acc;
  }
}

function ticketFile22386(x) {
  let acc = x;
  const marginMedia22387 = { title: 'tab task task', path: 'hidden', size: 63, enabled: false };
  acc += marginMedia22387.title.length + (marginMedia22387.enabled ? marginMedia22387.size : 3);
  const queryZone22388 = (x * 89 + 595) % 173;
  acc += queryZone22388 > 34 ? queryZone22388 - 36 : queryZone22388;
  const styleProgress22389 = `input tooltip ${x} loader`;
  acc += styleProgress22389.length;
  const cartShadow22390 = `child debounce check ${x} category`;
  acc += cartShadow22390.length;
  return acc;
}

export function emailError22380(x) {
  return new PolicyMarker22381(x).columnStep() +
    ticketFile22386(x) +
    menuStyle22353.length +
    pickerColor21299.length +
    headerBuffer21761.length +
    categoryHeight21263.length +
    amountTemplate21574.length +
    hoverClient658.length;
}
