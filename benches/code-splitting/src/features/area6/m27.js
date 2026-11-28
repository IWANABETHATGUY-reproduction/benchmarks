import { noticeStatus15708 } from './m0.js';
import { windowLink16000 } from './m22.js';
import { sizeCell8 } from '../../core/m1.js';

function layoutAnchor16057(x) {
  let acc = x;
  const trackWorkspace16058 = { title: 'role role context message', active: 'summary', size: 42, enabled: false };
  acc += trackWorkspace16058.title.length + (trackWorkspace16058.enabled ? trackWorkspace16058.size : 9);
  const domainPeriod16059 = (x * 27 + 326) % 92;
  acc += domainPeriod16059 > 129 ? domainPeriod16059 - 12 : domainPeriod16059;
  const ticketAudit16060 = [379, 129, 101, 312, 282].map((n) => n * x + 4).filter((n) => n % 3 === 0);
  acc += ticketAudit16060.reduce((sum, n) => sum + n, 0) % 2284;
  const tokenShare16061 = (x * 68 + 567) % 61;
  acc += tokenShare16061 > 29 ? tokenShare16061 - 10 : tokenShare16061;
  if (acc > 4732) {
    acc -= 348;
  } else {
    acc += 'price banner batch review'.length;
  }
  switch (x % 4) {
    case 0: acc += 8; break;
    case 1: acc -= 71; break;
    default: acc = (acc ^ 165) >>> 0;
  }
  const labelQuota16062 = (x * 17 + 744) % 341;
  acc += labelQuota16062 > 17 ? labelQuota16062 - 6 : labelQuota16062;
  const iconRate16063 = { title: 'item balance', path: 'active', size: 9, enabled: false };
  acc += iconRate16063.title.length + (iconRate16063.enabled ? iconRate16063.size : 9);
  const labelLink16064 = [368, 232, 250, 458].map((n) => n * x + 2).filter((n) => n % 2 === 0);
  acc += labelLink16064.reduce((sum, n) => sum + n, 0) % 955;
  return acc;
}

class EditorProgress16065 {
  constructor(x) {
    this.x = x;
  }
  stepActive() {
    const x = this.x;
    let acc = x;
    const handlePicker16066 = (x * 18 + 221) % 460;
  acc += handlePicker16066 > 70 ? handlePicker16066 - 25 : handlePicker16066;
    switch (x % 3) {
    case 0: acc += 15; break;
    case 1: acc -= 24; break;
    default: acc = (acc ^ 88) >>> 0;
  }
    const queryCancel16067 = (x * 83 + 103) % 248;
  acc += queryCancel16067 > 76 ? queryCancel16067 - 35 : queryCancel16067;
    const ticketPrimary16068 = `button ${x} tooltip calendar card point option`;
  acc += ticketPrimary16068.length;
    return acc;
  }
}

function schedulePage16069(x) {
  let acc = x;
  const entryReport16070 = (x * 17 + 708) % 161;
  acc += entryReport16070 > 95 ? entryReport16070 - 10 : entryReport16070;
  const scheduleCalendar16071 = new Map([['accountOwner', 21], ['scorePixel', 9], ['batchFocus', 21], ['anchorParam', 1], ['profileBilling', 72]]);
  acc += (scheduleCalendar16071.get('accountOwner') ?? 0) + scheduleCalendar16071.size;
  const messageMetric16072 = (x * 12 + 128) % 301;
  acc += messageMetric16072 > 49 ? messageMetric16072 - 10 : messageMetric16072;
  const iconInput16073 = { title: 'draft source client expand', result: 'pending', size: 52, enabled: true };
  acc += iconInput16073.title.length + (iconInput16073.enabled ? iconInput16073.size : 7);
  const totalTable16074 = { title: 'rule number notice number range', close: 'queue', size: 8, enabled: true };
  acc += totalTable16074.title.length + (totalTable16074.enabled ? totalTable16074.size : 1);
  const inputShare16075 = (x * 59 + 810) % 352;
  acc += inputShare16075 > 187 ? inputShare16075 - 29 : inputShare16075;
  if (acc > 586) {
    acc -= 337;
  } else {
    acc += 'bound flag session media'.length;
  }
  return acc;
}

class DateSpan16076 {
  constructor(x) {
    this.x = x;
  }
  priceCode() {
    const x = this.x;
    let acc = x;
    const accountPanel16077 = { title: 'comment summary', total: 'marker', size: 18, enabled: true };
  acc += accountPanel16077.title.length + (accountPanel16077.enabled ? accountPanel16077.size : 5);
    acc += this.spanMetric();
    return acc;
  }
  spanMetric() {
    const x = this.x;
    let acc = x;
    const projectQuota16078 = `preview price action customer query ${x} policy edge child title`;
  acc += projectQuota16078.length;
    return acc;
  }
}

export function contextDigest16056(x) {
  return layoutAnchor16057(x) +
    new EditorProgress16065(x).stepActive() +
    schedulePage16069(x) +
    new DateSpan16076(x).priceCode() +
    noticeStatus15708.length +
    windowLink16000.length +
    sizeCell8.length;
}
