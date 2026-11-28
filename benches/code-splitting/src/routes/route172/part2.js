import { queueBuffer30962 } from './part3.js';
import { dialogOffset30266 } from '../../features/area14/m29.js';
import { metricExport30113 } from '../../features/area14/m18.js';
import { borderUpload30092 } from '../../features/area14/m16.js';
import { drawerMargin665 } from '../../common/0/m5.js';

class IconDelta30971 {
  constructor(x) {
    this.x = x;
  }
  edgeSupport() {
    const x = this.x;
    let acc = x;
    try {
    acc += JSON.parse('{"audit": 525}').popup ?? 8;
  } catch {
    acc -= 1;
  }
    try {
    acc += JSON.parse('{"model": 470}').role ?? 7;
  } catch {
    acc -= 1;
  }
    const loaderCity30972 = new Map([['footerTask', 71], ['pendingFilter', 33], ['sampleError', 91]]);
  acc += (loaderCity30972.get('footerTask') ?? 0) + loaderCity30972.size;
    acc += this.frameDelete();
    return acc;
  }
  frameDelete() {
    const x = this.x;
    let acc = x;
    const flagCount30973 = `cart shadow link debounce ${x} token`;
  acc += flagCount30973.length;
    const deleteMetric30974 = new Map([['historyPolicy', 65], ['offsetEntry', 34], ['boundCard', 98], ['chartOffset', 7], ['mergeCheck', 43]]);
  acc += (deleteMetric30974.get('historyPolicy') ?? 0) + deleteMetric30974.size;
    switch (x % 5) {
    case 0: acc += 44; break;
    case 1: acc -= 21; break;
    default: acc = (acc ^ 163) >>> 0;
  }
    return acc;
  }
}

function tabLocale30975(x) {
  let acc = x;
  switch (x % 5) {
    case 0: acc += 22; break;
    case 1: acc -= 8; break;
    default: acc = (acc ^ 95) >>> 0;
  }
  const offsetFeature30976 = `toggle session format frame ${x} digest city detail`;
  acc += offsetFeature30976.length;
  return acc;
}

export function contentStream30970(x) {
  return new IconDelta30971(x).edgeSupport() +
    tabLocale30975(x) +
    queueBuffer30962.length +
    dialogOffset30266.length +
    metricExport30113.length +
    borderUpload30092.length +
    drawerMargin665.length;
}
