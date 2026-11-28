import { mergeProgress29474 } from './part1.js';
import { pointQuery28298 } from '../../features/area13/m1.js';
import { teamTarget28607 } from '../../features/area13/m22.js';
import { badgeContact28307 } from '../../features/area13/m2.js';

function commitFilter29494(x) {
  let acc = x;
  const detailDrawer29495 = `popup title ${x} cart config cart`;
  acc += detailDrawer29495.length;
  const metricApply29496 = (x * 28 + 233) % 221;
  acc += metricApply29496 > 84 ? metricApply29496 - 15 : metricApply29496;
  for (let i = 0; i < 3; i++) {
    acc += (i * 47 + x) % 25;
  }
  const modelColor29497 = [142, 328, 243, 166].map((n) => n * x + 6).filter((n) => n % 5 === 0);
  acc += modelColor29497.reduce((sum, n) => sum + n, 0) % 2755;
  const menuVendor29498 = new Map([['handleCity', 86], ['searchFrame', 35], ['filterDialog', 42]]);
  acc += (menuVendor29498.get('handleCity') ?? 0) + menuVendor29498.size;
  return acc;
}

export function dataInput29493(x) {
  return commitFilter29494(x) +
    mergeProgress29474.length +
    pointQuery28298.length +
    teamTarget28607.length +
    badgeContact28307.length;
}
