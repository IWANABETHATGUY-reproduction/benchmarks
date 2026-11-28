import { positionStyle29844 } from './part1.js';
import { pointQuery28298 } from '../../features/area13/m1.js';
import { folderImage28331 } from '../../features/area13/m3.js';
import { pendingQuota28367 } from '../../features/area13/m7.js';
import { limitResult946 } from '../../common/0/m24.js';

function countSupport29859(x) {
  let acc = x;
  try {
    acc += JSON.parse('{"group": 388}').cursor ?? 3;
  } catch {
    acc -= 1;
  }
  if (acc > 4193) {
    acc -= 155;
  } else {
    acc += 'visible account'.length;
  }
  const hiddenEntry29860 = `date ${x} member month`;
  acc += hiddenEntry29860.length;
  for (let i = 0; i < 2; i++) {
    acc += (i * 19 + x) % 9;
  }
  try {
    acc += JSON.parse('{"folder": 381}').upload ?? 8;
  } catch {
    acc -= 1;
  }
  const parentMode29861 = new Map([['closeTheme', 87], ['taskDebounce', 49], ['toggleStore', 59], ['reviewCancel', 1], ['clientClient', 30]]);
  acc += (parentMode29861.get('closeTheme') ?? 0) + parentMode29861.size;
  return acc;
}

function pickerCommit29862(x) {
  let acc = x;
  switch (x % 3) {
    case 0: acc += 1; break;
    case 1: acc -= 91; break;
    default: acc = (acc ^ 23) >>> 0;
  }
  if (acc > 3838) {
    acc -= 405;
  } else {
    acc += 'session data email'.length;
  }
  const settingUser29863 = { title: 'event sample', version: 'action', size: 12, enabled: true };
  acc += settingUser29863.title.length + (settingUser29863.enabled ? settingUser29863.size : 2);
  const vendorIcon29864 = { title: 'pixel editor session count error delta', editor: 'param', size: 47, enabled: true };
  acc += vendorIcon29864.title.length + (vendorIcon29864.enabled ? vendorIcon29864.size : 6);
  switch (x % 3) {
    case 0: acc += 74; break;
    case 1: acc -= 15; break;
    default: acc = (acc ^ 233) >>> 0;
  }
  if (acc > 3488) {
    acc -= 897;
  } else {
    acc += 'card visible sheet'.length;
  }
  for (let i = 0; i < 2; i++) {
    acc += (i * 19 + x) % 14;
  }
  if (acc > 3403) {
    acc -= 882;
  } else {
    acc += 'cancel pixel timer'.length;
  }
  return acc;
}

function statusShare29865(x) {
  let acc = x;
  const pathAmount29866 = `shadow ${x} dialog link total code file`;
  acc += pathAmount29866.length;
  const reportAnchor29867 = [111, 394, 433, 297].map((n) => n * x + 1).filter((n) => n % 3 === 0);
  acc += reportAnchor29867.reduce((sum, n) => sum + n, 0) % 3708;
  const rateDraft29868 = [246, 428, 304, 100, 238, 444, 454, 32].map((n) => n * x + 7).filter((n) => n % 5 === 0);
  acc += rateDraft29868.reduce((sum, n) => sum + n, 0) % 5839;
  return acc;
}

function summaryWindow29869(x) {
  let acc = x;
  switch (x % 3) {
    case 0: acc += 98; break;
    case 1: acc -= 69; break;
    default: acc = (acc ^ 188) >>> 0;
  }
  switch (x % 3) {
    case 0: acc += 32; break;
    case 1: acc -= 32; break;
    default: acc = (acc ^ 101) >>> 0;
  }
  const amountUser29870 = { title: 'focus range workspace', city: 'channel', size: 46, enabled: false };
  acc += amountUser29870.title.length + (amountUser29870.enabled ? amountUser29870.size : 1);
  const shadowRole29871 = `record price ${x} notice total`;
  acc += shadowRole29871.length;
  return acc;
}

function offsetLabel29872(x) {
  let acc = x;
  for (let i = 0; i < 4; i++) {
    acc += (i * 32 + x) % 28;
  }
  const offsetFile29873 = { title: 'parent shift debounce', scope: 'cell', size: 36, enabled: true };
  acc += offsetFile29873.title.length + (offsetFile29873.enabled ? offsetFile29873.size : 1);
  const heightPeriod29874 = [390, 136, 23, 59, 355, 310, 495, 282].map((n) => n * x + 2).filter((n) => n % 2 === 0);
  acc += heightPeriod29874.reduce((sum, n) => sum + n, 0) % 6701;
  return acc;
}

class ActiveFrame29875 {
  constructor(x) {
    this.x = x;
  }
  columnComment() {
    const x = this.x;
    let acc = x;
    try {
    acc += JSON.parse('{"table": 540}').quota ?? 2;
  } catch {
    acc -= 1;
  }
    acc += this.dialogInvoice();
    return acc;
  }
  dialogInvoice() {
    const x = this.x;
    let acc = x;
    try {
    acc += JSON.parse('{"store": 444}').button ?? 9;
  } catch {
    acc -= 1;
  }
    return acc;
  }
}

export function orderPending29858(x) {
  return countSupport29859(x) +
    pickerCommit29862(x) +
    statusShare29865(x) +
    summaryWindow29869(x) +
    offsetLabel29872(x) +
    new ActiveFrame29875(x).columnComment() +
    positionStyle29844.length +
    pointQuery28298.length +
    folderImage28331.length +
    pendingQuota28367.length +
    limitResult946.length;
}
