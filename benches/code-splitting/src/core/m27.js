import { contentHidden167 } from './m11.js';
import { auditLimit0 } from './m0.js';

class EdgeChannel431 {
  constructor(x) {
    this.x = x;
  }
  buttonDashboard() {
    const x = this.x;
    let acc = x;
    const contextMargin432 = (x * 48 + 941) % 162;
  acc += contextMargin432 > 108 ? contextMargin432 - 17 : contextMargin432;
    try {
    acc += JSON.parse('{"image": 597}').span ?? 9;
  } catch {
    acc -= 1;
  }
    const scheduleSection433 = { title: 'feature policy entry scope profile hidden', footer: 'confirm', size: 19, enabled: true };
  acc += scheduleSection433.title.length + (scheduleSection433.enabled ? scheduleSection433.size : 4);
    try {
    acc += JSON.parse('{"domain": 108}').edge ?? 9;
  } catch {
    acc -= 1;
  }
    return acc;
  }
}

function modalPoint434(x) {
  let acc = x;
  switch (x % 4) {
    case 0: acc += 69; break;
    case 1: acc -= 35; break;
    default: acc = (acc ^ 208) >>> 0;
  }
  const searchActive435 = `message row ${x} status config hidden toggle branch`;
  acc += searchActive435.length;
  const labelBatch436 = { title: 'close screen image list theme context', hover: 'action', size: 15, enabled: false };
  acc += labelBatch436.title.length + (labelBatch436.enabled ? labelBatch436.size : 7);
  try {
    acc += JSON.parse('{"folder": 969}').payment ?? 1;
  } catch {
    acc -= 1;
  }
  const frameSort437 = [296, 273, 29].map((n) => n * x + 6).filter((n) => n % 4 === 0);
  acc += frameSort437.reduce((sum, n) => sum + n, 0) % 7494;
  if (acc > 2499) {
    acc -= 817;
  } else {
    acc += 'margin screen plan'.length;
  }
  return acc;
}

export function parentEdge430(x) {
  return new EdgeChannel431(x).buttonDashboard() +
    modalPoint434(x) +
    contentHidden167.length +
    auditLimit0.length;
}
