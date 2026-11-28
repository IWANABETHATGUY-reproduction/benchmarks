import { domainBadge21248 } from './m0.js';
import { auditLimit0 } from '../../core/m0.js';

function pixelMenu21424(x) {
  let acc = x;
  try {
    acc += JSON.parse('{"group": 535}').display ?? 8;
  } catch {
    acc -= 1;
  }
  const targetSession21425 = [185, 234, 288, 86, 148, 142, 371].map((n) => n * x + 7).filter((n) => n % 2 === 0);
  acc += targetSession21425.reduce((sum, n) => sum + n, 0) % 4856;
  if (acc > 509) {
    acc -= 434;
  } else {
    acc += 'user request'.length;
  }
  const primaryShift21426 = [420, 471, 112, 485].map((n) => n * x + 6).filter((n) => n % 3 === 0);
  acc += primaryShift21426.reduce((sum, n) => sum + n, 0) % 1696;
  const historyRow21427 = (x * 62 + 893) % 281;
  acc += historyRow21427 > 15 ? historyRow21427 - 46 : historyRow21427;
  try {
    acc += JSON.parse('{"balance": 551}').code ?? 3;
  } catch {
    acc -= 1;
  }
  try {
    acc += JSON.parse('{"link": 488}').total ?? 3;
  } catch {
    acc -= 1;
  }
  const storeSource21428 = new Map([['exportPixel', 25], ['panelDetail', 38], ['documentAmount', 60]]);
  acc += (storeSource21428.get('exportPixel') ?? 0) + storeSource21428.size;
  return acc;
}

class ButtonDomain21429 {
  constructor(x) {
    this.x = x;
  }
  captionCancel() {
    const x = this.x;
    let acc = x;
    const memberHistory21430 = `audit cursor ${x} email dashboard button policy profile`;
  acc += memberHistory21430.length;
    acc += this.toggleDashboard();
    acc += this.offsetMerge();
    return acc;
  }
  toggleDashboard() {
    const x = this.x;
    let acc = x;
    const domainData21431 = `icon input banner ${x} editor zone file card`;
  acc += domainData21431.length;
    return acc;
  }
  offsetMerge() {
    const x = this.x;
    let acc = x;
    if (acc > 4424) {
    acc -= 696;
  } else {
    acc += 'export button category'.length;
  }
    return acc;
  }
}

export function offsetRule21423(x) {
  return pixelMenu21424(x) +
    new ButtonDomain21429(x).captionCancel() +
    domainBadge21248.length +
    auditLimit0.length;
}
