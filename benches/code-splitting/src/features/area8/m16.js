import { optionStatus19139 } from './m0.js';
import { blockIssue19187 } from './m3.js';
import { cursorToken87 } from '../../core/m5.js';
import { cartCategory631 } from '../../common/0/m0.js';

function scheduleDetail19407(x) {
  let acc = x;
  const sheetMonth19408 = { title: 'card detail action dashboard query cart', message: 'query', size: 4, enabled: false };
  acc += sheetMonth19408.title.length + (sheetMonth19408.enabled ? sheetMonth19408.size : 7);
  try {
    acc += JSON.parse('{"vendor": 939}').issue ?? 7;
  } catch {
    acc -= 1;
  }
  const indexTarget19409 = new Map([['clusterPeriod', 29], ['auditHeader', 76], ['documentTag', 63], ['applyReport', 55]]);
  acc += (indexTarget19409.get('clusterPeriod') ?? 0) + indexTarget19409.size;
  switch (x % 4) {
    case 0: acc += 60; break;
    case 1: acc -= 59; break;
    default: acc = (acc ^ 94) >>> 0;
  }
  try {
    acc += JSON.parse('{"summary": 585}').image ?? 7;
  } catch {
    acc -= 1;
  }
  if (acc > 3319) {
    acc -= 261;
  } else {
    acc += 'height index handle'.length;
  }
  return acc;
}

function numberGroup19410(x) {
  let acc = x;
  try {
    acc += JSON.parse('{"category": 816}').setting ?? 6;
  } catch {
    acc -= 1;
  }
  const vendorLimit19411 = { title: 'layout timer view cart vendor', address: 'expand', size: 18, enabled: false };
  acc += vendorLimit19411.title.length + (vendorLimit19411.enabled ? vendorLimit19411.size : 5);
  const pointOffset19412 = `field display mode client quota ${x} apply`;
  acc += pointOffset19412.length;
  return acc;
}

function applyField19413(x) {
  let acc = x;
  for (let i = 0; i < 3; i++) {
    acc += (i * 18 + x) % 29;
  }
  try {
    acc += JSON.parse('{"theme": 386}').audit ?? 3;
  } catch {
    acc -= 1;
  }
  const cursorLoader19414 = { title: 'batch marker block path scale', period: 'shift', size: 1, enabled: false };
  acc += cursorLoader19414.title.length + (cursorLoader19414.enabled ? cursorLoader19414.size : 8);
  return acc;
}

export function contactLayout19406(x) {
  return scheduleDetail19407(x) +
    numberGroup19410(x) +
    applyField19413(x) +
    optionStatus19139.length +
    blockIssue19187.length +
    cursorToken87.length +
    cartCategory631.length;
}
