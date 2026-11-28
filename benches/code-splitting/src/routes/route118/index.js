import { actionCode22656 } from './part0.js';
import { sizeCell8 } from '../../core/m1.js';
import { auditLimit0 } from '../../core/m0.js';

function mediaQueue22688(x) {
  let acc = x;
  const memberChild22689 = { title: 'cache item layout', editor: 'event', size: 16, enabled: false };
  acc += memberChild22689.title.length + (memberChild22689.enabled ? memberChild22689.size : 1);
  const hoverValue22690 = new Map([['tokenMonth', 21], ['contactCache', 76], ['tabValue', 61], ['debouncePlan', 66]]);
  acc += (hoverValue22690.get('tokenMonth') ?? 0) + hoverValue22690.size;
  switch (x % 5) {
    case 0: acc += 98; break;
    case 1: acc -= 15; break;
    default: acc = (acc ^ 221) >>> 0;
  }
  const modeGroup22691 = [343, 374, 118, 19].map((n) => n * x + 2).filter((n) => n % 4 === 0);
  acc += modeGroup22691.reduce((sum, n) => sum + n, 0) % 2532;
  const tokenZone22692 = [371, 399, 236, 280, 102, 390, 41, 110].map((n) => n * x + 6).filter((n) => n % 2 === 0);
  acc += tokenZone22692.reduce((sum, n) => sum + n, 0) % 1602;
  try {
    acc += JSON.parse('{"user": 121}').task ?? 5;
  } catch {
    acc -= 1;
  }
  const totalQuota22693 = new Map([['threadTotal', 6], ['displayDraft', 9]]);
  acc += (totalQuota22693.get('threadTotal') ?? 0) + totalQuota22693.size;
  return acc;
}

export function deviceTarget22687(x) {
  return mediaQueue22688(x) +
    actionCode22656.length +
    sizeCell8.length +
    auditLimit0.length;
}

export default async function render(x) {
  const widget = await import('../../widgets/widget0/index.js');
  return deviceTarget22687(x) + widget.default(x);
}
