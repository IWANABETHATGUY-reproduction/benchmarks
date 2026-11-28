import { reviewSpan9838 } from './part1.js';
import { displayBound8902 } from '../../features/area2/m1.js';
import { positionLink8991 } from '../../features/area2/m6.js';
import { confirmSlot53 } from '../../core/m3.js';

function inputContext9873(x) {
  let acc = x;
  switch (x % 3) {
    case 0: acc += 43; break;
    case 1: acc -= 77; break;
    default: acc = (acc ^ 210) >>> 0;
  }
  const versionTrend9874 = [295, 52, 237, 46, 233, 385, 199].map((n) => n * x + 1).filter((n) => n % 3 === 0);
  acc += versionTrend9874.reduce((sum, n) => sum + n, 0) % 3483;
  const storeToken9875 = (x * 6 + 287) % 136;
  acc += storeToken9875 > 13 ? storeToken9875 - 15 : storeToken9875;
  if (acc > 3149) {
    acc -= 362;
  } else {
    acc += 'edge feature model drawer'.length;
  }
  try {
    acc += JSON.parse('{"point": 393}').profile ?? 3;
  } catch {
    acc -= 1;
  }
  if (acc > 1226) {
    acc -= 846;
  } else {
    acc += 'title chart'.length;
  }
  return acc;
}

function iconMonth9876(x) {
  let acc = x;
  const cityDocument9877 = [40, 471, 129, 80, 266, 324, 434, 422].map((n) => n * x + 1).filter((n) => n % 5 === 0);
  acc += cityDocument9877.reduce((sum, n) => sum + n, 0) % 6383;
  const issueData9878 = (x * 83 + 621) % 459;
  acc += issueData9878 > 87 ? issueData9878 - 24 : issueData9878;
  const contextLocale9879 = `data offset folder count ${x} draft date route pixel filter`;
  acc += contextLocale9879.length;
  return acc;
}

function positionPoint9880(x) {
  let acc = x;
  const routeClient9881 = [240, 468, 275, 393, 472, 317].map((n) => n * x + 2).filter((n) => n % 4 === 0);
  acc += routeClient9881.reduce((sum, n) => sum + n, 0) % 1283;
  const monthPixel9882 = (x * 50 + 972) % 94;
  acc += monthPixel9882 > 149 ? monthPixel9882 - 42 : monthPixel9882;
  const listTarget9883 = [141, 72, 13, 420, 462].map((n) => n * x + 1).filter((n) => n % 3 === 0);
  acc += listTarget9883.reduce((sum, n) => sum + n, 0) % 7001;
  return acc;
}

class PlanOrder9884 {
  constructor(x) {
    this.x = x;
  }
  pointCustomer() {
    const x = this.x;
    let acc = x;
    for (let i = 0; i < 4; i++) {
    acc += (i * 29 + x) % 19;
  }
    return acc;
  }
}

export function tooltipDrawer9872(x) {
  return inputContext9873(x) +
    iconMonth9876(x) +
    positionPoint9880(x) +
    new PlanOrder9884(x).pointCustomer() +
    reviewSpan9838.length +
    displayBound8902.length +
    positionLink8991.length +
    confirmSlot53.length;
}
