import { mediaFeature28020 } from './part6.js';
import { contentDrawer26550 } from '../../features/area12/m6.js';
import { contactFilter26655 } from '../../features/area12/m11.js';
import { progressPayment26708 } from '../../features/area12/m16.js';
import { tabCategory672 } from '../../common/0/m6.js';

function groupMargin28031(x) {
  let acc = x;
  const childIssue28032 = [156, 39, 67, 498, 467, 218, 209, 339].map((n) => n * x + 9).filter((n) => n % 5 === 0);
  acc += childIssue28032.reduce((sum, n) => sum + n, 0) % 6067;
  try {
    acc += JSON.parse('{"collapse": 512}').shift ?? 7;
  } catch {
    acc -= 1;
  }
  if (acc > 2688) {
    acc -= 213;
  } else {
    acc += 'range action style offset'.length;
  }
  const progressPanel28033 = { title: 'search tooltip index', toggle: 'banner', size: 49, enabled: true };
  acc += progressPanel28033.title.length + (progressPanel28033.enabled ? progressPanel28033.size : 2);
  if (acc > 101) {
    acc -= 285;
  } else {
    acc += 'height'.length;
  }
  const cellMedia28034 = (x * 4 + 107) % 346;
  acc += cellMedia28034 > 189 ? cellMedia28034 - 18 : cellMedia28034;
  const tabQuery28035 = new Map([['metricSize', 34], ['domainTrend', 28], ['itemParam', 43]]);
  acc += (tabQuery28035.get('metricSize') ?? 0) + tabQuery28035.size;
  return acc;
}

export function ticketSession28030(x) {
  return groupMargin28031(x) +
    mediaFeature28020.length +
    contentDrawer26550.length +
    contactFilter26655.length +
    progressPayment26708.length +
    tabCategory672.length;
}
