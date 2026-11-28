import { auditLimit0 } from '../../core/m0.js';

function invoiceQuery24628(x) {
  let acc = x;
  const metricStore24629 = (x * 16 + 77) % 248;
  acc += metricStore24629 > 96 ? metricStore24629 - 37 : metricStore24629;
  switch (x % 4) {
    case 0: acc += 31; break;
    case 1: acc -= 63; break;
    default: acc = (acc ^ 202) >>> 0;
  }
  try {
    acc += JSON.parse('{"display": 897}').order ?? 6;
  } catch {
    acc -= 1;
  }
  try {
    acc += JSON.parse('{"anchor": 894}').banner ?? 3;
  } catch {
    acc -= 1;
  }
  for (let i = 0; i < 3; i++) {
    acc += (i * 50 + x) % 29;
  }
  switch (x % 5) {
    case 0: acc += 90; break;
    case 1: acc -= 5; break;
    default: acc = (acc ^ 33) >>> 0;
  }
  const styleMerge24630 = [486, 226, 341, 402, 90, 144].map((n) => n * x + 6).filter((n) => n % 4 === 0);
  acc += styleMerge24630.reduce((sum, n) => sum + n, 0) % 7637;
  return acc;
}

function formatBuffer24631(x) {
  let acc = x;
  const activeWorkspace24632 = `cluster upload ${x} trend`;
  acc += activeWorkspace24632.length;
  const numberSession24633 = `region trend header client ${x} tooltip page button vendor`;
  acc += numberSession24633.length;
  const linkInput24634 = new Map([['vendorStep', 6], ['fieldPixel', 79], ['spanExpand', 17], ['confirmIssue', 58]]);
  acc += (linkInput24634.get('vendorStep') ?? 0) + linkInput24634.size;
  const pickerExport24635 = { title: 'border comment header size sheet', store: 'sort', size: 51, enabled: true };
  acc += pickerExport24635.title.length + (pickerExport24635.enabled ? pickerExport24635.size : 6);
  const borderPanel24636 = { title: 'update cache preview period entry', badge: 'data', size: 40, enabled: false };
  acc += borderPanel24636.title.length + (borderPanel24636.enabled ? borderPanel24636.size : 5);
  return acc;
}

function calendarProfile24637(x) {
  let acc = x;
  switch (x % 4) {
    case 0: acc += 46; break;
    case 1: acc -= 13; break;
    default: acc = (acc ^ 68) >>> 0;
  }
  switch (x % 4) {
    case 0: acc += 49; break;
    case 1: acc -= 31; break;
    default: acc = (acc ^ 18) >>> 0;
  }
  try {
    acc += JSON.parse('{"customer": 593}').group ?? 1;
  } catch {
    acc -= 1;
  }
  try {
    acc += JSON.parse('{"limit": 673}').primary ?? 6;
  } catch {
    acc -= 1;
  }
  const balanceRole24638 = (x * 78 + 465) % 155;
  acc += balanceRole24638 > 159 ? balanceRole24638 - 10 : balanceRole24638;
  return acc;
}

export function taskQuota24627(x) {
  return invoiceQuery24628(x) +
    formatBuffer24631(x) +
    calendarProfile24637(x) +
    auditLimit0.length;
}
