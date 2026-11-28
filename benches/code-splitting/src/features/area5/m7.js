import { slotHidden14114 } from './m6.js';
import { toggleStep14000 } from './m0.js';
import { optionEdge69 } from '../../core/m4.js';

class PixelSetting14127 {
  constructor(x) {
    this.x = x;
  }
  vendorContent() {
    const x = this.x;
    let acc = x;
    switch (x % 5) {
    case 0: acc += 37; break;
    case 1: acc -= 52; break;
    default: acc = (acc ^ 154) >>> 0;
  }
    if (acc > 1924) {
    acc -= 934;
  } else {
    acc += 'token vendor'.length;
  }
    try {
    acc += JSON.parse('{"asset": 932}').summary ?? 6;
  } catch {
    acc -= 1;
  }
    const errorCaption14128 = `code ${x} point`;
  acc += errorCaption14128.length;
    const trendBalance14129 = (x * 82 + 866) % 227;
  acc += trendBalance14129 > 82 ? trendBalance14129 - 26 : trendBalance14129;
    switch (x % 4) {
    case 0: acc += 44; break;
    case 1: acc -= 69; break;
    default: acc = (acc ^ 117) >>> 0;
  }
    return acc;
  }
}

function positionCard14130(x) {
  let acc = x;
  try {
    acc += JSON.parse('{"select": 27}').commit ?? 8;
  } catch {
    acc -= 1;
  }
  const accountImage14131 = new Map([['spanHandle', 49], ['digestMetric', 37]]);
  acc += (accountImage14131.get('spanHandle') ?? 0) + accountImage14131.size;
  const projectTicket14132 = new Map([['styleCard', 58], ['fieldHidden', 57], ['tagTeam', 79], ['policyModel', 40]]);
  acc += (projectTicket14132.get('styleCard') ?? 0) + projectTicket14132.size;
  if (acc > 2140) {
    acc -= 965;
  } else {
    acc += 'frame data'.length;
  }
  for (let i = 0; i < 2; i++) {
    acc += (i * 69 + x) % 31;
  }
  const rowTag14133 = { title: 'merge card feature upload', plan: 'chart', size: 27, enabled: true };
  acc += rowTag14133.title.length + (rowTag14133.enabled ? rowTag14133.size : 9);
  return acc;
}

export function pointOption14126(x) {
  return new PixelSetting14127(x).vendorContent() +
    positionCard14130(x) +
    slotHidden14114.length +
    toggleStep14000.length +
    optionEdge69.length;
}
