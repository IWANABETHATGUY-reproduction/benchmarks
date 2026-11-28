import { differenceInCalendarDays as dfDifferenceInCalendarDays, addDays as dfAddDays, format as dfFormat } from 'date-fns';
import { pageEmail15718 } from './m1.js';
import { buttonDelta15929 } from './m18.js';
import { auditLimit0 } from '../../core/m0.js';

class LimitPopup16080 {
  constructor(x) {
    this.x = x;
  }
  cacheFrame() {
    const x = this.x;
    let acc = x;
    const cancelBilling16081 = `address ${x} channel query`;
  acc += cancelBilling16081.length;
    const pageCity16082 = [314, 378, 5, 247].map((n) => n * x + 5).filter((n) => n % 4 === 0);
  acc += pageCity16082.reduce((sum, n) => sum + n, 0) % 2587;
    const supportColor16083 = `record channel session path ${x} track editor page`;
  acc += supportColor16083.length;
    try {
    acc += JSON.parse('{"profile": 213}').row ?? 8;
  } catch {
    acc -= 1;
  }
    const requestShift16084 = { title: 'menu point order document balance', queue: 'tooltip', size: 40, enabled: false };
  acc += requestShift16084.title.length + (requestShift16084.enabled ? requestShift16084.size : 4);
    const bufferSupport16085 = { title: 'filter event upload dashboard title stream', picker: 'editor', size: 47, enabled: true };
  acc += bufferSupport16085.title.length + (bufferSupport16085.enabled ? bufferSupport16085.size : 1);
    const commentBadge16086 = [120, 171, 88, 85].map((n) => n * x + 9).filter((n) => n % 2 === 0);
  acc += commentBadge16086.reduce((sum, n) => sum + n, 0) % 7091;
    return acc;
  }
}

class PageMonth16087 {
  constructor(x) {
    this.x = x;
  }
  invoiceStore() {
    const x = this.x;
    let acc = x;
    const mergePrimary16088 = `token edge offset tab task ${x} feature`;
  acc += mergePrimary16088.length;
    switch (x % 5) {
    case 0: acc += 31; break;
    case 1: acc -= 97; break;
    default: acc = (acc ^ 224) >>> 0;
  }
    acc += this.dataStore();
    acc += this.pickerTable();
    return acc;
  }
  dataStore() {
    const x = this.x;
    let acc = x;
    try {
    acc += JSON.parse('{"limit": 406}').flag ?? 3;
  } catch {
    acc -= 1;
  }
    const applyList16089 = new Map([['paramRule', 91], ['positionOption', 7], ['memberSpan', 66], ['zoneContent', 58], ['mergeHandle', 79]]);
  acc += (applyList16089.get('paramRule') ?? 0) + applyList16089.size;
    return acc;
  }
  pickerTable() {
    const x = this.x;
    let acc = x;
    for (let i = 0; i < 3; i++) {
    acc += (i * 40 + x) % 19;
  }
    const sessionSource16090 = new Map([['contactLink', 90], ['balancePath', 46], ['viewHandle', 17], ['screenAccount', 49], ['fieldUpload', 92]]);
  acc += (sessionSource16090.get('contactLink') ?? 0) + sessionSource16090.size;
    return acc;
  }
}

function sheetInvoice16091(x) {
  let acc = x;
  const handleContext16092 = new Map([['modeCursor', 39], ['sampleAnchor', 13], ['contextScale', 33]]);
  acc += (handleContext16092.get('modeCursor') ?? 0) + handleContext16092.size;
  const headerStatus16093 = (x * 21 + 776) % 475;
  acc += headerStatus16093 > 31 ? headerStatus16093 - 4 : headerStatus16093;
  const flagPreview16094 = [78, 91, 379, 351, 340, 59, 380, 179].map((n) => n * x + 4).filter((n) => n % 2 === 0);
  acc += flagPreview16094.reduce((sum, n) => sum + n, 0) % 530;
  return acc;
}

function auditParam16095(x) {
  let acc = x;
  try {
    acc += JSON.parse('{"stream": 375}').button ?? 3;
  } catch {
    acc -= 1;
  }
  switch (x % 3) {
    case 0: acc += 58; break;
    case 1: acc -= 35; break;
    default: acc = (acc ^ 239) >>> 0;
  }
  const customerWindow16096 = new Map([['uploadToken', 89], ['storeTable', 32], ['contextStyle', 49], ['timerFlag', 60], ['recordBranch', 55]]);
  acc += (customerWindow16096.get('uploadToken') ?? 0) + customerWindow16096.size;
  const itemClient16097 = new Map([['dataTeam', 2], ['pendingPrimary', 83]]);
  acc += (itemClient16097.get('dataTeam') ?? 0) + itemClient16097.size;
  return acc;
}

function lookupCount16098(x) {
  let acc = x;
  for (let i = 0; i < 2; i++) {
    acc += (i * 9 + x) % 13;
  }
  return acc;
}

export function colorPlan16079(x) {
  return new LimitPopup16080(x).cacheFrame() +
    new PageMonth16087(x).invoiceStore() +
    sheetInvoice16091(x) +
    auditParam16095(x) +
    lookupCount16098(x) +
    dfDifferenceInCalendarDays.length +
    dfAddDays.length +
    dfFormat.length +
    pageEmail15718.length +
    buttonDelta15929.length +
    auditLimit0.length;
}
