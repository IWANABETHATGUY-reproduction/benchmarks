import { widthRole22043 } from './part4.js';
import { itemScope21397 } from '../../features/area9/m10.js';
import { pickerColor21299 } from '../../features/area9/m3.js';
import { domainBadge21248 } from '../../features/area9/m0.js';
import { cartCategory631 } from '../../common/0/m0.js';

function commitSpan22056(x) {
  let acc = x;
  const monthColor22057 = (x * 73 + 68) % 403;
  acc += monthColor22057 > 82 ? monthColor22057 - 16 : monthColor22057;
  const filterCategory22058 = new Map([['emailEvent', 4], ['uploadWorkspace', 46], ['applyCategory', 41], ['visibleDate', 99], ['searchIcon', 66]]);
  acc += (filterCategory22058.get('emailEvent') ?? 0) + filterCategory22058.size;
  const metricCard22059 = new Map([['debounceTimer', 66], ['shareRegion', 36], ['cursorUser', 50], ['addressSpan', 30]]);
  acc += (metricCard22059.get('debounceTimer') ?? 0) + metricCard22059.size;
  return acc;
}

class QuotaSeries22060 {
  constructor(x) {
    this.x = x;
  }
  threadQueue() {
    const x = this.x;
    let acc = x;
    const domainBlock22061 = (x * 21 + 216) % 30;
  acc += domainBlock22061 > 184 ? domainBlock22061 - 8 : domainBlock22061;
    const regionCart22062 = { title: 'hover date', result: 'price', size: 46, enabled: true };
  acc += regionCart22062.title.length + (regionCart22062.enabled ? regionCart22062.size : 5);
    for (let i = 0; i < 2; i++) {
    acc += (i * 8 + x) % 11;
  }
    return acc;
  }
}

function updateDelta22063(x) {
  let acc = x;
  const formatTrend22064 = new Map([['anchorHistory', 99], ['localeCustomer', 44], ['commentScale', 71], ['lookupBadge', 56], ['addressFolder', 63]]);
  acc += (formatTrend22064.get('anchorHistory') ?? 0) + formatTrend22064.size;
  const sourceLookup22065 = new Map([['cellPayment', 26], ['heightTrend', 56], ['configCollapse', 82], ['listModel', 21], ['userDrawer', 27]]);
  acc += (sourceLookup22065.get('cellPayment') ?? 0) + sourceLookup22065.size;
  const tooltipSetting22066 = new Map([['themeChannel', 14], ['timerSchedule', 50], ['viewCode', 73], ['countInvoice', 14]]);
  acc += (tooltipSetting22066.get('themeChannel') ?? 0) + tooltipSetting22066.size;
  return acc;
}

export function sourceScore22055(x) {
  return commitSpan22056(x) +
    new QuotaSeries22060(x).threadQueue() +
    updateDelta22063(x) +
    widthRole22043.length +
    itemScope21397.length +
    pickerColor21299.length +
    domainBadge21248.length +
    cartCategory631.length;
}
