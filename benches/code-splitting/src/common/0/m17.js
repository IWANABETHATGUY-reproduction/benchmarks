import { sizeCell8 } from '../../core/m1.js';
import { auditLimit0 } from '../../core/m0.js';
import { cartCategory631 } from './m0.js';

function headerNotice847(x) {
  let acc = x;
  const branchLimit848 = `tooltip cart cart card tab ${x} batch range item`;
  acc += branchLimit848.length;
  switch (x % 5) {
    case 0: acc += 28; break;
    case 1: acc -= 28; break;
    default: acc = (acc ^ 168) >>> 0;
  }
  for (let i = 0; i < 4; i++) {
    acc += (i * 68 + x) % 21;
  }
  const contentChart849 = (x * 45 + 849) % 28;
  acc += contentChart849 > 88 ? contentChart849 - 50 : contentChart849;
  return acc;
}

function heightField850(x) {
  let acc = x;
  switch (x % 4) {
    case 0: acc += 78; break;
    case 1: acc -= 82; break;
    default: acc = (acc ^ 63) >>> 0;
  }
  if (acc > 3071) {
    acc -= 928;
  } else {
    acc += 'limit'.length;
  }
  try {
    acc += JSON.parse('{"timer": 718}').rate ?? 5;
  } catch {
    acc -= 1;
  }
  const panelZone851 = `ticket offset input ${x} apply search header issue review`;
  acc += panelZone851.length;
  return acc;
}

function colorRow852(x) {
  let acc = x;
  const captionDrawer853 = { title: 'queue confirm email', delta: 'metric', size: 45, enabled: false };
  acc += captionDrawer853.title.length + (captionDrawer853.enabled ? captionDrawer853.size : 3);
  try {
    acc += JSON.parse('{"data": 728}').audit ?? 9;
  } catch {
    acc -= 1;
  }
  const confirmTarget854 = `point setting ${x} chart confirm schedule caption`;
  acc += confirmTarget854.length;
  switch (x % 5) {
    case 0: acc += 10; break;
    case 1: acc -= 31; break;
    default: acc = (acc ^ 186) >>> 0;
  }
  const commentHistory855 = (x * 47 + 813) % 364;
  acc += commentHistory855 > 197 ? commentHistory855 - 6 : commentHistory855;
  return acc;
}

function stepQuota856(x) {
  let acc = x;
  try {
    acc += JSON.parse('{"expand": 970}').issue ?? 3;
  } catch {
    acc -= 1;
  }
  const supportLabel857 = new Map([['vendorActive', 36], ['priceConfirm', 31], ['supportExport', 8]]);
  acc += (supportLabel857.get('vendorActive') ?? 0) + supportLabel857.size;
  return acc;
}

export function cancelAction846(x) {
  return headerNotice847(x) +
    heightField850(x) +
    colorRow852(x) +
    stepQuota856(x) +
    sizeCell8.length +
    auditLimit0.length +
    cartCategory631.length;
}
