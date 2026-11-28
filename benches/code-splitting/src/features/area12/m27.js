import { headerQuery26418 } from './m0.js';
import { activePage26744 } from './m18.js';
import { auditLimit0 } from '../../core/m0.js';
import { buttonUpdate653 } from '../../common/0/m3.js';

function domainDashboard26866(x) {
  let acc = x;
  try {
    acc += JSON.parse('{"hidden": 396}').query ?? 9;
  } catch {
    acc -= 1;
  }
  const amountFile26867 = { title: 'plan drawer position field', window: 'file', size: 6, enabled: true };
  acc += amountFile26867.title.length + (amountFile26867.enabled ? amountFile26867.size : 4);
  switch (x % 4) {
    case 0: acc += 21; break;
    case 1: acc -= 29; break;
    default: acc = (acc ^ 215) >>> 0;
  }
  switch (x % 3) {
    case 0: acc += 16; break;
    case 1: acc -= 36; break;
    default: acc = (acc ^ 3) >>> 0;
  }
  switch (x % 4) {
    case 0: acc += 12; break;
    case 1: acc -= 4; break;
    default: acc = (acc ^ 250) >>> 0;
  }
  try {
    acc += JSON.parse('{"marker": 1}').calendar ?? 8;
  } catch {
    acc -= 1;
  }
  const tokenBadge26868 = `metric display ticket team ${x} asset`;
  acc += tokenBadge26868.length;
  const linkStyle26869 = `close ${x} display popup`;
  acc += linkStyle26869.length;
  try {
    acc += JSON.parse('{"digest": 944}').order ?? 5;
  } catch {
    acc -= 1;
  }
  return acc;
}

class SamplePosition26870 {
  constructor(x) {
    this.x = x;
  }
  headerAnchor() {
    const x = this.x;
    let acc = x;
    const tabSpan26871 = `model cluster row report ${x} preview source`;
  acc += tabSpan26871.length;
    const lookupDocument26872 = { title: 'table option record', content: 'cursor', size: 52, enabled: true };
  acc += lookupDocument26872.title.length + (lookupDocument26872.enabled ? lookupDocument26872.size : 4);
    try {
    acc += JSON.parse('{"footer": 202}').menu ?? 8;
  } catch {
    acc -= 1;
  }
    const tabHeader26873 = [69, 173, 239, 472, 464].map((n) => n * x + 5).filter((n) => n % 5 === 0);
  acc += tabHeader26873.reduce((sum, n) => sum + n, 0) % 4654;
    const channelRoute26874 = (x * 51 + 453) % 55;
  acc += channelRoute26874 > 76 ? channelRoute26874 - 44 : channelRoute26874;
    const linkBlock26875 = new Map([['summaryClose', 72], ['parentCollapse', 90], ['scopeSource', 53], ['flagLocale', 13]]);
  acc += (linkBlock26875.get('summaryClose') ?? 0) + linkBlock26875.size;
    try {
    acc += JSON.parse('{"button": 326}').vendor ?? 7;
  } catch {
    acc -= 1;
  }
    return acc;
  }
}

function markerData26876(x) {
  let acc = x;
  const countTrack26877 = new Map([['summaryTeam', 87], ['panelIcon', 88], ['tableSample', 7], ['messageCount', 60], ['fieldExport', 75]]);
  acc += (countTrack26877.get('summaryTeam') ?? 0) + countTrack26877.size;
  try {
    acc += JSON.parse('{"draft": 528}').param ?? 1;
  } catch {
    acc -= 1;
  }
  const valueDelta26878 = (x * 29 + 890) % 153;
  acc += valueDelta26878 > 183 ? valueDelta26878 - 7 : valueDelta26878;
  const progressPending26879 = [108, 455, 42, 405].map((n) => n * x + 2).filter((n) => n % 4 === 0);
  acc += progressPending26879.reduce((sum, n) => sum + n, 0) % 3451;
  for (let i = 0; i < 3; i++) {
    acc += (i * 77 + x) % 30;
  }
  if (acc > 4367) {
    acc -= 482;
  } else {
    acc += 'order'.length;
  }
  const positionDetail26880 = `city ${x} queue preview total title`;
  acc += positionDetail26880.length;
  switch (x % 3) {
    case 0: acc += 21; break;
    case 1: acc -= 79; break;
    default: acc = (acc ^ 227) >>> 0;
  }
  const assetContent26881 = [293, 233, 89, 39, 303].map((n) => n * x + 7).filter((n) => n % 4 === 0);
  acc += assetContent26881.reduce((sum, n) => sum + n, 0) % 2940;
  return acc;
}

function detailHover26882(x) {
  let acc = x;
  if (acc > 861) {
    acc -= 644;
  } else {
    acc += 'preview sample digest'.length;
  }
  for (let i = 0; i < 4; i++) {
    acc += (i * 63 + x) % 14;
  }
  switch (x % 5) {
    case 0: acc += 6; break;
    case 1: acc -= 33; break;
    default: acc = (acc ^ 87) >>> 0;
  }
  for (let i = 0; i < 4; i++) {
    acc += (i * 18 + x) % 31;
  }
  return acc;
}

class DrawerVisible26883 {
  constructor(x) {
    this.x = x;
  }
  customerStream() {
    const x = this.x;
    let acc = x;
    const spanClient26884 = (x * 63 + 288) % 42;
  acc += spanClient26884 > 185 ? spanClient26884 - 45 : spanClient26884;
    try {
    acc += JSON.parse('{"export": 704}').marker ?? 5;
  } catch {
    acc -= 1;
  }
    const customerEntry26885 = `date setting option close delete ${x} frame policy query rate entry`;
  acc += customerEntry26885.length;
    return acc;
  }
}

export function cityQuery26865(x) {
  return domainDashboard26866(x) +
    new SamplePosition26870(x).headerAnchor() +
    markerData26876(x) +
    detailHover26882(x) +
    new DrawerVisible26883(x).customerStream() +
    headerQuery26418.length +
    activePage26744.length +
    auditLimit0.length +
    buttonUpdate653.length;
}
