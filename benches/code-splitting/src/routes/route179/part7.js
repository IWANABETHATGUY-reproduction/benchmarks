import { dialogTooltip29882 } from '../../features/area14/m0.js';
import { filterChart29888 } from '../../features/area14/m1.js';

function collapseDraft31503(x) {
  let acc = x;
  const planCount31504 = { title: 'edge email position label member', config: 'price', size: 41, enabled: true };
  acc += planCount31504.title.length + (planCount31504.enabled ? planCount31504.size : 7);
  try {
    acc += JSON.parse('{"branch": 635}').confirm ?? 9;
  } catch {
    acc -= 1;
  }
  switch (x % 3) {
    case 0: acc += 51; break;
    case 1: acc -= 5; break;
    default: acc = (acc ^ 69) >>> 0;
  }
  const domainScale31505 = new Map([['assetDelta', 28], ['inputPixel', 44], ['metricMarker', 65], ['sectionApply', 6], ['workspacePath', 50]]);
  acc += (domainScale31505.get('assetDelta') ?? 0) + domainScale31505.size;
  for (let i = 0; i < 4; i++) {
    acc += (i * 42 + x) % 18;
  }
  switch (x % 4) {
    case 0: acc += 47; break;
    case 1: acc -= 92; break;
    default: acc = (acc ^ 252) >>> 0;
  }
  return acc;
}

function issueTooltip31506(x) {
  let acc = x;
  try {
    acc += JSON.parse('{"toggle": 284}').document ?? 4;
  } catch {
    acc -= 1;
  }
  const accountStore31507 = `path ${x} document buffer title`;
  acc += accountStore31507.length;
  const digestTrack31508 = [478, 35, 308, 128, 266, 398, 131, 479].map((n) => n * x + 9).filter((n) => n % 2 === 0);
  acc += digestTrack31508.reduce((sum, n) => sum + n, 0) % 5911;
  const pageTitle31509 = { title: 'confirm sheet', sample: 'metric', size: 48, enabled: true };
  acc += pageTitle31509.title.length + (pageTitle31509.enabled ? pageTitle31509.size : 9);
  switch (x % 3) {
    case 0: acc += 4; break;
    case 1: acc -= 76; break;
    default: acc = (acc ^ 42) >>> 0;
  }
  return acc;
}

export function periodToken31502(x) {
  return collapseDraft31503(x) +
    issueTooltip31506(x) +
    dialogTooltip29882.length +
    filterChart29888.length;
}
