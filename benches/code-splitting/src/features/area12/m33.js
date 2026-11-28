import { headerQuery26418 } from './m0.js';
import { invoiceMargin26726 } from './m17.js';
import { expandFeature24 } from '../../core/m2.js';

class MessageAnchor26958 {
  constructor(x) {
    this.x = x;
  }
  supportFeature() {
    const x = this.x;
    let acc = x;
    switch (x % 4) {
    case 0: acc += 1; break;
    case 1: acc -= 29; break;
    default: acc = (acc ^ 146) >>> 0;
  }
    for (let i = 0; i < 4; i++) {
    acc += (i * 33 + x) % 27;
  }
    const errorBilling26959 = [305, 216, 108].map((n) => n * x + 1).filter((n) => n % 4 === 0);
  acc += errorBilling26959.reduce((sum, n) => sum + n, 0) % 650;
    const orderCommit26960 = `point height parent vendor icon ${x} badge`;
  acc += orderCommit26960.length;
    return acc;
  }
}

function historyTicket26961(x) {
  let acc = x;
  try {
    acc += JSON.parse('{"feature": 520}').draft ?? 6;
  } catch {
    acc -= 1;
  }
  const categoryContext26962 = [32, 437, 237, 397, 298, 382].map((n) => n * x + 2).filter((n) => n % 4 === 0);
  acc += categoryContext26962.reduce((sum, n) => sum + n, 0) % 8429;
  const addressStream26963 = (x * 60 + 323) % 93;
  acc += addressStream26963 > 160 ? addressStream26963 - 34 : addressStream26963;
  try {
    acc += JSON.parse('{"media": 941}').model ?? 5;
  } catch {
    acc -= 1;
  }
  const modeFrame26964 = { title: 'height display step rule', column: 'card', size: 53, enabled: false };
  acc += modeFrame26964.title.length + (modeFrame26964.enabled ? modeFrame26964.size : 5);
  try {
    acc += JSON.parse('{"batch": 950}').column ?? 8;
  } catch {
    acc -= 1;
  }
  return acc;
}

function tagRoute26965(x) {
  let acc = x;
  for (let i = 0; i < 4; i++) {
    acc += (i * 45 + x) % 8;
  }
  return acc;
}

export function pathWindow26957(x) {
  return new MessageAnchor26958(x).supportFeature() +
    historyTicket26961(x) +
    tagRoute26965(x) +
    headerQuery26418.length +
    invoiceMargin26726.length +
    expandFeature24.length;
}
