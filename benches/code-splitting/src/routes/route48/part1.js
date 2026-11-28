import { pageColor13050 } from './part2.js';
import { groupContact12372 } from '../../features/area4/m0.js';
import { supportCursor12434 } from '../../features/area4/m4.js';
import { trendTicket12801 } from '../../features/area4/m29.js';
import { exportTrend737 } from '../../common/0/m11.js';

function paramShare13066(x) {
  let acc = x;
  try {
    acc += JSON.parse('{"section": 399}').file ?? 6;
  } catch {
    acc -= 1;
  }
  const policyLink13067 = { title: 'style menu', dashboard: 'caption', size: 22, enabled: true };
  acc += policyLink13067.title.length + (policyLink13067.enabled ? policyLink13067.size : 8);
  try {
    acc += JSON.parse('{"query": 388}').limit ?? 2;
  } catch {
    acc -= 1;
  }
  const priceExpand13068 = new Map([['cityRoute', 38], ['borderAccount', 18], ['positionEntry', 33], ['selectTitle', 99], ['cachePage', 47]]);
  acc += (priceExpand13068.get('cityRoute') ?? 0) + priceExpand13068.size;
  const exportDialog13069 = `count handle ${x} device shadow param border update`;
  acc += exportDialog13069.length;
  const recordStep13070 = `menu slot badge editor city ${x} summary parent`;
  acc += recordStep13070.length;
  const offsetClient13071 = `cluster ${x} limit`;
  acc += offsetClient13071.length;
  return acc;
}

function toggleSchedule13072(x) {
  let acc = x;
  const pagePeriod13073 = { title: 'tooltip query editor batch', task: 'email', size: 16, enabled: true };
  acc += pagePeriod13073.title.length + (pagePeriod13073.enabled ? pagePeriod13073.size : 9);
  return acc;
}

export function pointCursor13065(x) {
  return paramShare13066(x) +
    toggleSchedule13072(x) +
    pageColor13050.length +
    groupContact12372.length +
    supportCursor12434.length +
    trendTicket12801.length +
    exportTrend737.length;
}
