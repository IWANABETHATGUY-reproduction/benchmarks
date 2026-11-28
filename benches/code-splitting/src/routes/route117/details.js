import { categoryHeight21263 } from '../../features/area9/m1.js';
import { domainBadge21248 } from '../../features/area9/m0.js';
import { previewFormat21317 } from '../../features/area9/m6.js';

function loaderDrawer22625(x) {
  let acc = x;
  const zoneOption22626 = new Map([['columnView', 75], ['buttonOffset', 58], ['inputThread', 35]]);
  acc += (zoneOption22626.get('columnView') ?? 0) + zoneOption22626.size;
  try {
    acc += JSON.parse('{"active": 205}').view ?? 6;
  } catch {
    acc -= 1;
  }
  if (acc > 1607) {
    acc -= 675;
  } else {
    acc += 'sample'.length;
  }
  if (acc > 4783) {
    acc -= 213;
  } else {
    acc += 'request option total delta'.length;
  }
  return acc;
}

function badgeView22627(x) {
  let acc = x;
  const toggleQuota22628 = `group pending contact header ${x} client edge editor`;
  acc += toggleQuota22628.length;
  const contactSummary22629 = new Map([['lookupCount', 45], ['anchorThread', 14]]);
  acc += (contactSummary22629.get('lookupCount') ?? 0) + contactSummary22629.size;
  for (let i = 0; i < 3; i++) {
    acc += (i * 43 + x) % 13;
  }
  const codeFooter22630 = { title: 'cluster tooltip size edge sheet tooltip', view: 'chart', size: 1, enabled: false };
  acc += codeFooter22630.title.length + (codeFooter22630.enabled ? codeFooter22630.size : 7);
  switch (x % 4) {
    case 0: acc += 7; break;
    case 1: acc -= 35; break;
    default: acc = (acc ^ 252) >>> 0;
  }
  const requestSummary22631 = [219, 18, 73].map((n) => n * x + 8).filter((n) => n % 4 === 0);
  acc += requestSummary22631.reduce((sum, n) => sum + n, 0) % 5864;
  return acc;
}

export function expandThread22624(x) {
  return loaderDrawer22625(x) +
    badgeView22627(x) +
    categoryHeight21263.length +
    domainBadge21248.length +
    previewFormat21317.length;
}
