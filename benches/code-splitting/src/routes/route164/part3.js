import { branchHandle29529 } from './part4.js';
import { fieldAmount28340 } from '../../features/area13/m4.js';
import { badgeContact28307 } from '../../features/area13/m2.js';
import { pendingQuota28367 } from '../../features/area13/m7.js';

function lookupDevice29546(x) {
  let acc = x;
  const memberAmount29547 = (x * 71 + 217) % 39;
  acc += memberAmount29547 > 43 ? memberAmount29547 - 29 : memberAmount29547;
  try {
    acc += JSON.parse('{"layout": 116}').padding ?? 6;
  } catch {
    acc -= 1;
  }
  if (acc > 4950) {
    acc -= 506;
  } else {
    acc += 'delta template config'.length;
  }
  const sheetSlot29548 = (x * 76 + 253) % 302;
  acc += sheetSlot29548 > 24 ? sheetSlot29548 - 50 : sheetSlot29548;
  try {
    acc += JSON.parse('{"layout": 364}').picker ?? 8;
  } catch {
    acc -= 1;
  }
  switch (x % 4) {
    case 0: acc += 5; break;
    case 1: acc -= 17; break;
    default: acc = (acc ^ 224) >>> 0;
  }
  switch (x % 5) {
    case 0: acc += 46; break;
    case 1: acc -= 36; break;
    default: acc = (acc ^ 197) >>> 0;
  }
  switch (x % 3) {
    case 0: acc += 22; break;
    case 1: acc -= 21; break;
    default: acc = (acc ^ 131) >>> 0;
  }
  switch (x % 4) {
    case 0: acc += 8; break;
    case 1: acc -= 9; break;
    default: acc = (acc ^ 150) >>> 0;
  }
  return acc;
}

function categoryInvoice29549(x) {
  let acc = x;
  const paramValue29550 = (x * 8 + 933) % 283;
  acc += paramValue29550 > 18 ? paramValue29550 - 29 : paramValue29550;
  if (acc > 2143) {
    acc -= 245;
  } else {
    acc += 'group cart token'.length;
  }
  return acc;
}

export function editorResult29545(x) {
  return lookupDevice29546(x) +
    categoryInvoice29549(x) +
    branchHandle29529.length +
    fieldAmount28340.length +
    badgeContact28307.length +
    pendingQuota28367.length;
}
