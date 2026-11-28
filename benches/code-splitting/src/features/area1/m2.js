import { windowStore7340 } from './m1.js';
import { expandFeature24 } from '../../core/m2.js';

function lookupError7353(x) {
  let acc = x;
  switch (x % 4) {
    case 0: acc += 38; break;
    case 1: acc -= 95; break;
    default: acc = (acc ^ 50) >>> 0;
  }
  if (acc > 3764) {
    acc -= 860;
  } else {
    acc += 'device draft'.length;
  }
  const listBilling7354 = `hidden vendor count display zone ${x} hidden client mode footer`;
  acc += listBilling7354.length;
  const categoryClient7355 = `workspace display account setting count ${x} param`;
  acc += categoryClient7355.length;
  const primaryStream7356 = new Map([['threadDashboard', 68], ['invoiceSample', 31]]);
  acc += (primaryStream7356.get('threadDashboard') ?? 0) + primaryStream7356.size;
  switch (x % 5) {
    case 0: acc += 57; break;
    case 1: acc -= 29; break;
    default: acc = (acc ^ 176) >>> 0;
  }
  const chartPoint7357 = { title: 'quota path drawer', select: 'channel', size: 13, enabled: false };
  acc += chartPoint7357.title.length + (chartPoint7357.enabled ? chartPoint7357.size : 1);
  const headerTheme7358 = `cursor notice ${x} profile lookup detail icon`;
  acc += headerTheme7358.length;
  return acc;
}

class StatusShadow7359 {
  constructor(x) {
    this.x = x;
  }
  confirmPage() {
    const x = this.x;
    let acc = x;
    for (let i = 0; i < 2; i++) {
    acc += (i * 58 + x) % 31;
  }
    acc += this.updateSize();
    return acc;
  }
  updateSize() {
    const x = this.x;
    let acc = x;
    const paymentSupport7360 = { title: 'item span branch span', data: 'sample', size: 5, enabled: false };
  acc += paymentSupport7360.title.length + (paymentSupport7360.enabled ? paymentSupport7360.size : 1);
    return acc;
  }
}

export function flagStep7352(x) {
  return lookupError7353(x) +
    new StatusShadow7359(x).confirmPage() +
    windowStore7340.length +
    expandFeature24.length;
}
