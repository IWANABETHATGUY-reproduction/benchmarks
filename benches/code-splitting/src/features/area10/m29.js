import { ticketSort22913 } from './m6.js';
import { uploadPayment22836 } from './m1.js';
import { auditLimit0 } from '../../core/m0.js';
import { primaryBlock958 } from '../../common/0/m25.js';

function routeBilling23300(x) {
  let acc = x;
  if (acc > 1445) {
    acc -= 410;
  } else {
    acc += 'address progress banner confirm'.length;
  }
  const titleTab23301 = new Map([['contextDelete', 80], ['indexHistory', 19], ['searchToken', 68]]);
  acc += (titleTab23301.get('contextDelete') ?? 0) + titleTab23301.size;
  if (acc > 1051) {
    acc -= 927;
  } else {
    acc += 'device score invoice'.length;
  }
  for (let i = 0; i < 2; i++) {
    acc += (i * 74 + x) % 11;
  }
  switch (x % 5) {
    case 0: acc += 86; break;
    case 1: acc -= 77; break;
    default: acc = (acc ^ 211) >>> 0;
  }
  const headerFolder23302 = [196, 220, 118, 144, 114, 83, 274, 354].map((n) => n * x + 2).filter((n) => n % 5 === 0);
  acc += headerFolder23302.reduce((sum, n) => sum + n, 0) % 9372;
  try {
    acc += JSON.parse('{"track": 376}').child ?? 1;
  } catch {
    acc -= 1;
  }
  switch (x % 3) {
    case 0: acc += 54; break;
    case 1: acc -= 72; break;
    default: acc = (acc ^ 28) >>> 0;
  }
  switch (x % 4) {
    case 0: acc += 89; break;
    case 1: acc -= 18; break;
    default: acc = (acc ^ 69) >>> 0;
  }
  return acc;
}

function accountCommit23303(x) {
  let acc = x;
  switch (x % 5) {
    case 0: acc += 95; break;
    case 1: acc -= 25; break;
    default: acc = (acc ^ 41) >>> 0;
  }
  try {
    acc += JSON.parse('{"screen": 874}').scale ?? 2;
  } catch {
    acc -= 1;
  }
  const tokenUser23304 = { title: 'session size profile child task cluster', label: 'sheet', size: 12, enabled: true };
  acc += tokenUser23304.title.length + (tokenUser23304.enabled ? tokenUser23304.size : 8);
  const marginFrame23305 = { title: 'issue series field', layout: 'option', size: 25, enabled: true };
  acc += marginFrame23305.title.length + (marginFrame23305.enabled ? marginFrame23305.size : 6);
  return acc;
}

function hoverShare23306(x) {
  let acc = x;
  if (acc > 4225) {
    acc -= 709;
  } else {
    acc += 'sheet index store payment'.length;
  }
  const pagePoint23307 = { title: 'address group path theme image visible', toggle: 'path', size: 4, enabled: true };
  acc += pagePoint23307.title.length + (pagePoint23307.enabled ? pagePoint23307.size : 3);
  try {
    acc += JSON.parse('{"input": 94}').check ?? 7;
  } catch {
    acc -= 1;
  }
  const addressBanner23308 = [371, 445, 443, 279, 340].map((n) => n * x + 7).filter((n) => n % 5 === 0);
  acc += addressBanner23308.reduce((sum, n) => sum + n, 0) % 3429;
  for (let i = 0; i < 2; i++) {
    acc += (i * 63 + x) % 17;
  }
  const windowSchedule23309 = `table rule child ${x} param notice`;
  acc += windowSchedule23309.length;
  return acc;
}

function featureBuffer23310(x) {
  let acc = x;
  const historyHidden23311 = `audit theme ${x} button month loader task`;
  acc += historyHidden23311.length;
  switch (x % 3) {
    case 0: acc += 11; break;
    case 1: acc -= 92; break;
    default: acc = (acc ^ 206) >>> 0;
  }
  for (let i = 0; i < 3; i++) {
    acc += (i * 72 + x) % 11;
  }
  const sheetShadow23312 = `icon field channel profile file ${x} popup project content`;
  acc += sheetShadow23312.length;
  return acc;
}

function errorItem23313(x) {
  let acc = x;
  const ruleTitle23314 = `item width zone icon ${x} user caption row`;
  acc += ruleTitle23314.length;
  const threadSection23315 = [218, 44, 391].map((n) => n * x + 9).filter((n) => n % 2 === 0);
  acc += threadSection23315.reduce((sum, n) => sum + n, 0) % 7223;
  const iconToken23316 = [178, 234, 83].map((n) => n * x + 1).filter((n) => n % 2 === 0);
  acc += iconToken23316.reduce((sum, n) => sum + n, 0) % 2434;
  return acc;
}

function styleReport23317(x) {
  let acc = x;
  const templateSample23318 = { title: 'child share slot', menu: 'cache', size: 15, enabled: false };
  acc += templateSample23318.title.length + (templateSample23318.enabled ? templateSample23318.size : 1);
  const valueParent23319 = new Map([['timerDialog', 4], ['flagOffset', 8], ['stepSheet', 95]]);
  acc += (valueParent23319.get('timerDialog') ?? 0) + valueParent23319.size;
  try {
    acc += JSON.parse('{"layout": 312}').collapse ?? 9;
  } catch {
    acc -= 1;
  }
  switch (x % 5) {
    case 0: acc += 25; break;
    case 1: acc -= 59; break;
    default: acc = (acc ^ 127) >>> 0;
  }
  return acc;
}

function optionHidden23320(x) {
  let acc = x;
  const summaryReport23321 = (x * 22 + 998) % 263;
  acc += summaryReport23321 > 10 ? summaryReport23321 - 23 : summaryReport23321;
  const dateQuota23322 = (x * 60 + 217) % 20;
  acc += dateQuota23322 > 92 ? dateQuota23322 - 13 : dateQuota23322;
  const frameSource23323 = { title: 'primary collapse expand panel', target: 'export', size: 48, enabled: true };
  acc += frameSource23323.title.length + (frameSource23323.enabled ? frameSource23323.size : 1);
  return acc;
}

export function pixelHeader23299(x) {
  return routeBilling23300(x) +
    accountCommit23303(x) +
    hoverShare23306(x) +
    featureBuffer23310(x) +
    errorItem23313(x) +
    styleReport23317(x) +
    optionHidden23320(x) +
    ticketSort22913.length +
    uploadPayment22836.length +
    auditLimit0.length +
    primaryBlock958.length;
}
