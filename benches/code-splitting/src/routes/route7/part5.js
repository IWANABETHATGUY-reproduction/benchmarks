import { columnChart6910 } from './part6.js';
import { reportTask5495 } from '../../features/area0/m11.js';
import { pixelTarget5471 } from '../../features/area0/m9.js';
import { featureHistory5386 } from '../../features/area0/m0.js';

function lookupBuffer6932(x) {
  let acc = x;
  const numberMenu6933 = new Map([['deviceIssue', 38], ['focusExpand', 20], ['cacheBranch', 12]]);
  acc += (numberMenu6933.get('deviceIssue') ?? 0) + numberMenu6933.size;
  const tableDate6934 = [388, 380, 105, 241, 329, 345, 179, 381].map((n) => n * x + 9).filter((n) => n % 4 === 0);
  acc += tableDate6934.reduce((sum, n) => sum + n, 0) % 2157;
  if (acc > 3282) {
    acc -= 406;
  } else {
    acc += 'series'.length;
  }
  const deltaQuery6935 = [171, 452, 145, 485, 401, 144].map((n) => n * x + 6).filter((n) => n % 4 === 0);
  acc += deltaQuery6935.reduce((sum, n) => sum + n, 0) % 590;
  const spanScreen6936 = new Map([['reportLocale', 49], ['rangeWindow', 11], ['bannerCursor', 36]]);
  acc += (spanScreen6936.get('reportLocale') ?? 0) + spanScreen6936.size;
  try {
    acc += JSON.parse('{"category": 251}').score ?? 6;
  } catch {
    acc -= 1;
  }
  return acc;
}

class ExportThread6937 {
  constructor(x) {
    this.x = x;
  }
  paymentDevice() {
    const x = this.x;
    let acc = x;
    try {
    acc += JSON.parse('{"email": 560}').search ?? 1;
  } catch {
    acc -= 1;
  }
    const errorStatus6938 = `footer format ${x} history row`;
  acc += errorStatus6938.length;
    acc += this.pendingFlag();
    return acc;
  }
  pendingFlag() {
    const x = this.x;
    let acc = x;
    const statusOrder6939 = (x * 79 + 984) % 83;
  acc += statusOrder6939 > 167 ? statusOrder6939 - 9 : statusOrder6939;
    try {
    acc += JSON.parse('{"score": 424}').editor ?? 5;
  } catch {
    acc -= 1;
  }
    return acc;
  }
}

function sectionConfirm6940(x) {
  let acc = x;
  const deleteVersion6941 = { title: 'marker channel', pixel: 'ticket', size: 15, enabled: false };
  acc += deleteVersion6941.title.length + (deleteVersion6941.enabled ? deleteVersion6941.size : 2);
  const footerScreen6942 = { title: 'merge asset price source', error: 'query', size: 64, enabled: true };
  acc += footerScreen6942.title.length + (footerScreen6942.enabled ? footerScreen6942.size : 7);
  const folderEntry6943 = [424, 14, 37, 210, 378, 271, 1].map((n) => n * x + 8).filter((n) => n % 4 === 0);
  acc += folderEntry6943.reduce((sum, n) => sum + n, 0) % 2541;
  for (let i = 0; i < 2; i++) {
    acc += (i * 20 + x) % 31;
  }
  if (acc > 3793) {
    acc -= 804;
  } else {
    acc += 'margin section'.length;
  }
  const requestBatch6944 = (x * 22 + 851) % 225;
  acc += requestBatch6944 > 174 ? requestBatch6944 - 50 : requestBatch6944;
  if (acc > 4663) {
    acc -= 858;
  } else {
    acc += 'token handle loader workspace'.length;
  }
  return acc;
}

function inputShare6945(x) {
  let acc = x;
  const resultLayout6946 = new Map([['streamFlag', 10], ['stepColor', 75], ['monthCell', 77]]);
  acc += (resultLayout6946.get('streamFlag') ?? 0) + resultLayout6946.size;
  if (acc > 1306) {
    acc -= 765;
  } else {
    acc += 'policy digest batch query'.length;
  }
  return acc;
}

export function storeEmail6931(x) {
  return lookupBuffer6932(x) +
    new ExportThread6937(x).paymentDevice() +
    sectionConfirm6940(x) +
    inputShare6945(x) +
    columnChart6910.length +
    reportTask5495.length +
    pixelTarget5471.length +
    featureHistory5386.length;
}
