import { rateCluster14014 } from '../../features/area5/m2.js';
import { dashboardBorder14250 } from '../../features/area5/m19.js';
import { toggleStep14000 } from '../../features/area5/m0.js';

function documentTicket15123(x) {
  let acc = x;
  switch (x % 4) {
    case 0: acc += 90; break;
    case 1: acc -= 99; break;
    default: acc = (acc ^ 241) >>> 0;
  }
  switch (x % 5) {
    case 0: acc += 82; break;
    case 1: acc -= 86; break;
    default: acc = (acc ^ 86) >>> 0;
  }
  for (let i = 0; i < 2; i++) {
    acc += (i * 41 + x) % 18;
  }
  for (let i = 0; i < 3; i++) {
    acc += (i * 26 + x) % 25;
  }
  const tooltipDevice15124 = new Map([['amountParam', 4], ['titleWidth', 2]]);
  acc += (tooltipDevice15124.get('amountParam') ?? 0) + tooltipDevice15124.size;
  return acc;
}

function issueFlag15125(x) {
  let acc = x;
  const toggleMetric15126 = `lookup link field region ${x} workspace`;
  acc += toggleMetric15126.length;
  const cityLayout15127 = (x * 30 + 693) % 293;
  acc += cityLayout15127 > 128 ? cityLayout15127 - 18 : cityLayout15127;
  for (let i = 0; i < 4; i++) {
    acc += (i * 51 + x) % 24;
  }
  for (let i = 0; i < 2; i++) {
    acc += (i * 26 + x) % 12;
  }
  const sessionMedia15128 = `position filter ${x} slot select score`;
  acc += sessionMedia15128.length;
  const titleBlock15129 = { title: 'review notice cursor bound', screen: 'param', size: 50, enabled: false };
  acc += titleBlock15129.title.length + (titleBlock15129.enabled ? titleBlock15129.size : 1);
  return acc;
}

export function blockData15122(x) {
  return documentTicket15123(x) +
    issueFlag15125(x) +
    rateCluster14014.length +
    dashboardBorder14250.length +
    toggleStep14000.length;
}
