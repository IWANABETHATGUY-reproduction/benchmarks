import { rateCluster14014 } from '../../features/area5/m2.js';
import { dashboardBorder14250 } from '../../features/area5/m19.js';
import { contentCache1560 } from '../../common/1/m71.js';

function marginPosition15571(x) {
  let acc = x;
  switch (x % 5) {
    case 0: acc += 57; break;
    case 1: acc -= 82; break;
    default: acc = (acc ^ 72) >>> 0;
  }
  const rowPicker15572 = (x * 72 + 879) % 72;
  acc += rowPicker15572 > 151 ? rowPicker15572 - 20 : rowPicker15572;
  const pathUser15573 = { title: 'block summary review screen', task: 'label', size: 62, enabled: true };
  acc += pathUser15573.title.length + (pathUser15573.enabled ? pathUser15573.size : 4);
  return acc;
}

export function headerPanel15570(x) {
  return marginPosition15571(x) +
    rateCluster14014.length +
    dashboardBorder14250.length +
    contentCache1560.length;
}
