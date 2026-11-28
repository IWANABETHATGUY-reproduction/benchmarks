import { applyOrder14162 } from '../../features/area5/m11.js';
import { toggleStep14000 } from '../../features/area5/m0.js';
import { markerClose14134 } from '../../features/area5/m8.js';

function numberCaption14596(x) {
  let acc = x;
  const paramOwner14597 = { title: 'invoice history progress', limit: 'cluster', size: 46, enabled: false };
  acc += paramOwner14597.title.length + (paramOwner14597.enabled ? paramOwner14597.size : 5);
  for (let i = 0; i < 3; i++) {
    acc += (i * 17 + x) % 22;
  }
  const noticeTooltip14598 = { title: 'media bound hover width summary asset', span: 'zone', size: 63, enabled: false };
  acc += noticeTooltip14598.title.length + (noticeTooltip14598.enabled ? noticeTooltip14598.size : 7);
  return acc;
}

function pageFooter14599(x) {
  let acc = x;
  const memberBatch14600 = new Map([['roleCart', 50], ['filterOption', 64], ['countSpan', 68], ['popupContact', 14]]);
  acc += (memberBatch14600.get('roleCart') ?? 0) + memberBatch14600.size;
  for (let i = 0; i < 2; i++) {
    acc += (i * 74 + x) % 8;
  }
  try {
    acc += JSON.parse('{"mode": 801}').commit ?? 9;
  } catch {
    acc -= 1;
  }
  if (acc > 1546) {
    acc -= 166;
  } else {
    acc += 'account content debounce upload'.length;
  }
  switch (x % 4) {
    case 0: acc += 10; break;
    case 1: acc -= 72; break;
    default: acc = (acc ^ 107) >>> 0;
  }
  return acc;
}

function paramPopup14601(x) {
  let acc = x;
  for (let i = 0; i < 3; i++) {
    acc += (i * 41 + x) % 22;
  }
  for (let i = 0; i < 3; i++) {
    acc += (i * 21 + x) % 17;
  }
  switch (x % 5) {
    case 0: acc += 54; break;
    case 1: acc -= 85; break;
    default: acc = (acc ^ 6) >>> 0;
  }
  try {
    acc += JSON.parse('{"editor": 641}').sort ?? 8;
  } catch {
    acc -= 1;
  }
  const paymentMenu14602 = `vendor cart ${x} delta`;
  acc += paymentMenu14602.length;
  const cartFocus14603 = new Map([['labelCard', 44], ['noticeQueue', 63], ['batchCaption', 70], ['contextPreview', 60], ['colorDomain', 12]]);
  acc += (cartFocus14603.get('labelCard') ?? 0) + cartFocus14603.size;
  for (let i = 0; i < 4; i++) {
    acc += (i * 65 + x) % 24;
  }
  return acc;
}

function scoreColumn14604(x) {
  let acc = x;
  switch (x % 5) {
    case 0: acc += 68; break;
    case 1: acc -= 32; break;
    default: acc = (acc ^ 17) >>> 0;
  }
  const tableRequest14605 = { title: 'audit source query', debounce: 'member', size: 54, enabled: false };
  acc += tableRequest14605.title.length + (tableRequest14605.enabled ? tableRequest14605.size : 7);
  try {
    acc += JSON.parse('{"row": 526}').payment ?? 7;
  } catch {
    acc -= 1;
  }
  return acc;
}

export function sizeSlot14595(x) {
  return numberCaption14596(x) +
    pageFooter14599(x) +
    paramPopup14601(x) +
    scoreColumn14604(x) +
    applyOrder14162.length +
    toggleStep14000.length +
    markerClose14134.length;
}
