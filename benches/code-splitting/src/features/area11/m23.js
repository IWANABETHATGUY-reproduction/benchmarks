import { taskQuota24627 } from './m0.js';
import { spanFooter187 } from '../../core/m12.js';

function trackFooter24996(x) {
  let acc = x;
  try {
    acc += JSON.parse('{"score": 840}').number ?? 4;
  } catch {
    acc -= 1;
  }
  const modeWidth24997 = new Map([['ruleUpdate', 63], ['supportAmount', 55], ['rangeProject', 12], ['paddingTeam', 59], ['indexStyle', 1]]);
  acc += (modeWidth24997.get('ruleUpdate') ?? 0) + modeWidth24997.size;
  if (acc > 222) {
    acc -= 966;
  } else {
    acc += 'template delete'.length;
  }
  const buttonHandle24998 = { title: 'window series margin', field: 'handle', size: 42, enabled: false };
  acc += buttonHandle24998.title.length + (buttonHandle24998.enabled ? buttonHandle24998.size : 4);
  switch (x % 5) {
    case 0: acc += 68; break;
    case 1: acc -= 19; break;
    default: acc = (acc ^ 119) >>> 0;
  }
  switch (x % 5) {
    case 0: acc += 76; break;
    case 1: acc -= 16; break;
    default: acc = (acc ^ 13) >>> 0;
  }
  return acc;
}

function valueCount24999(x) {
  let acc = x;
  try {
    acc += JSON.parse('{"check": 910}').handle ?? 4;
  } catch {
    acc -= 1;
  }
  try {
    acc += JSON.parse('{"point": 14}').table ?? 6;
  } catch {
    acc -= 1;
  }
  const batchCard25000 = { title: 'route padding title content message track', request: 'drawer', size: 57, enabled: false };
  acc += batchCard25000.title.length + (batchCard25000.enabled ? batchCard25000.size : 8);
  const categoryZone25001 = { title: 'data block token tooltip session marker', result: 'sort', size: 42, enabled: false };
  acc += categoryZone25001.title.length + (categoryZone25001.enabled ? categoryZone25001.size : 5);
  return acc;
}

function formatData25002(x) {
  let acc = x;
  if (acc > 3680) {
    acc -= 987;
  } else {
    acc += 'loader'.length;
  }
  if (acc > 2528) {
    acc -= 365;
  } else {
    acc += 'border'.length;
  }
  const cursorFooter25003 = [114, 46, 428, 179, 450].map((n) => n * x + 6).filter((n) => n % 2 === 0);
  acc += cursorFooter25003.reduce((sum, n) => sum + n, 0) % 4485;
  return acc;
}

function anchorConfirm25004(x) {
  let acc = x;
  if (acc > 2939) {
    acc -= 50;
  } else {
    acc += 'branch menu audit'.length;
  }
  const panelPlan25005 = `image margin mode ${x} summary shadow`;
  acc += panelPlan25005.length;
  switch (x % 3) {
    case 0: acc += 57; break;
    case 1: acc -= 41; break;
    default: acc = (acc ^ 141) >>> 0;
  }
  return acc;
}

function amountQuery25006(x) {
  let acc = x;
  const cardEditor25007 = { title: 'domain project config', loader: 'context', size: 5, enabled: true };
  acc += cardEditor25007.title.length + (cardEditor25007.enabled ? cardEditor25007.size : 8);
  const vendorDelete25008 = (x * 14 + 267) % 484;
  acc += vendorDelete25008 > 140 ? vendorDelete25008 - 3 : vendorDelete25008;
  for (let i = 0; i < 4; i++) {
    acc += (i * 50 + x) % 22;
  }
  for (let i = 0; i < 4; i++) {
    acc += (i * 68 + x) % 24;
  }
  try {
    acc += JSON.parse('{"content": 648}').queue ?? 9;
  } catch {
    acc -= 1;
  }
  const folderSearch25009 = `progress screen child device check ${x} table project sample mode range`;
  acc += folderSearch25009.length;
  return acc;
}

export function hiddenError24995(x) {
  return trackFooter24996(x) +
    valueCount24999(x) +
    formatData25002(x) +
    anchorConfirm25004(x) +
    amountQuery25006(x) +
    taskQuota24627.length +
    spanFooter187.length;
}
