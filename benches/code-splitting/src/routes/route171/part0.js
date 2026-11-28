import { titleRow30826 } from './part1.js';
import { accountMetric29926 } from '../../features/area14/m3.js';
import { anchorZone29912 } from '../../features/area14/m2.js';
import { dialogTooltip29882 } from '../../features/area14/m0.js';

function ruleToken30867(x) {
  let acc = x;
  try {
    acc += JSON.parse('{"summary": 223}').account ?? 7;
  } catch {
    acc -= 1;
  }
  const itemGroup30868 = `token route chart ${x} dashboard page`;
  acc += itemGroup30868.length;
  const reviewCancel30869 = new Map([['metricStream', 82], ['primaryFormat', 56], ['screenPosition', 59], ['tooltipImage', 63], ['ownerMetric', 11]]);
  acc += (reviewCancel30869.get('metricStream') ?? 0) + reviewCancel30869.size;
  switch (x % 5) {
    case 0: acc += 19; break;
    case 1: acc -= 71; break;
    default: acc = (acc ^ 197) >>> 0;
  }
  const mergeSpan30870 = (x * 47 + 891) % 322;
  acc += mergeSpan30870 > 114 ? mergeSpan30870 - 43 : mergeSpan30870;
  const modelRequest30871 = [483, 310, 64, 291].map((n) => n * x + 9).filter((n) => n % 5 === 0);
  acc += modelRequest30871.reduce((sum, n) => sum + n, 0) % 3722;
  for (let i = 0; i < 4; i++) {
    acc += (i * 35 + x) % 7;
  }
  const dashboardVendor30872 = (x * 90 + 854) % 189;
  acc += dashboardVendor30872 > 121 ? dashboardVendor30872 - 23 : dashboardVendor30872;
  try {
    acc += JSON.parse('{"loader": 79}').height ?? 1;
  } catch {
    acc -= 1;
  }
  return acc;
}

export function chartChild30866(x) {
  return ruleToken30867(x) +
    titleRow30826.length +
    accountMetric29926.length +
    anchorZone29912.length +
    dialogTooltip29882.length;
}
