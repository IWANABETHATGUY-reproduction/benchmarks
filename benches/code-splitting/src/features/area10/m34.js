import { uploadPayment22836 } from './m1.js';
import { auditLimit0 } from '../../core/m0.js';

function heightColumn23365(x) {
  let acc = x;
  switch (x % 3) {
    case 0: acc += 77; break;
    case 1: acc -= 6; break;
    default: acc = (acc ^ 38) >>> 0;
  }
  try {
    acc += JSON.parse('{"context": 872}').lookup ?? 1;
  } catch {
    acc -= 1;
  }
  try {
    acc += JSON.parse('{"price": 923}').version ?? 1;
  } catch {
    acc -= 1;
  }
  return acc;
}

function iconImage23366(x) {
  let acc = x;
  const previewParam23367 = `error ${x} target primary period count`;
  acc += previewParam23367.length;
  const fileBatch23368 = (x * 67 + 162) % 77;
  acc += fileBatch23368 > 86 ? fileBatch23368 - 50 : fileBatch23368;
  for (let i = 0; i < 2; i++) {
    acc += (i * 14 + x) % 31;
  }
  const orderInvoice23369 = { title: 'request contact track debounce hover branch', comment: 'sheet', size: 46, enabled: false };
  acc += orderInvoice23369.title.length + (orderInvoice23369.enabled ? orderInvoice23369.size : 5);
  const sortStyle23370 = [260, 407, 348].map((n) => n * x + 6).filter((n) => n % 4 === 0);
  acc += sortStyle23370.reduce((sum, n) => sum + n, 0) % 5996;
  try {
    acc += JSON.parse('{"flag": 627}').stream ?? 5;
  } catch {
    acc -= 1;
  }
  for (let i = 0; i < 4; i++) {
    acc += (i * 56 + x) % 27;
  }
  return acc;
}

function childModel23371(x) {
  let acc = x;
  switch (x % 4) {
    case 0: acc += 62; break;
    case 1: acc -= 63; break;
    default: acc = (acc ^ 238) >>> 0;
  }
  try {
    acc += JSON.parse('{"series": 809}').code ?? 6;
  } catch {
    acc -= 1;
  }
  switch (x % 5) {
    case 0: acc += 81; break;
    case 1: acc -= 70; break;
    default: acc = (acc ^ 220) >>> 0;
  }
  switch (x % 4) {
    case 0: acc += 64; break;
    case 1: acc -= 72; break;
    default: acc = (acc ^ 64) >>> 0;
  }
  switch (x % 5) {
    case 0: acc += 44; break;
    case 1: acc -= 61; break;
    default: acc = (acc ^ 32) >>> 0;
  }
  return acc;
}

function dataCursor23372(x) {
  let acc = x;
  const digestDisplay23373 = (x * 14 + 512) % 243;
  acc += digestDisplay23373 > 158 ? digestDisplay23373 - 23 : digestDisplay23373;
  try {
    acc += JSON.parse('{"session": 690}').chart ?? 4;
  } catch {
    acc -= 1;
  }
  if (acc > 1133) {
    acc -= 526;
  } else {
    acc += 'caption parent rule confirm'.length;
  }
  const statusPrice23374 = { title: 'count result step', ticket: 'dialog', size: 1, enabled: true };
  acc += statusPrice23374.title.length + (statusPrice23374.enabled ? statusPrice23374.size : 3);
  return acc;
}

function issueParam23375(x) {
  let acc = x;
  const noticeAnchor23376 = (x * 27 + 212) % 55;
  acc += noticeAnchor23376 > 156 ? noticeAnchor23376 - 31 : noticeAnchor23376;
  const viewQuery23377 = [345, 199, 241, 35, 73, 198, 283, 113].map((n) => n * x + 8).filter((n) => n % 2 === 0);
  acc += viewQuery23377.reduce((sum, n) => sum + n, 0) % 1509;
  if (acc > 3159) {
    acc -= 854;
  } else {
    acc += 'span project'.length;
  }
  if (acc > 1574) {
    acc -= 262;
  } else {
    acc += 'apply setting policy editor'.length;
  }
  try {
    acc += JSON.parse('{"series": 183}').filter ?? 2;
  } catch {
    acc -= 1;
  }
  const storeAction23378 = `contact ${x} flag`;
  acc += storeAction23378.length;
  try {
    acc += JSON.parse('{"row": 778}').task ?? 2;
  } catch {
    acc -= 1;
  }
  return acc;
}

function slotUpdate23379(x) {
  let acc = x;
  const exportFeature23380 = (x * 41 + 18) % 175;
  acc += exportFeature23380 > 28 ? exportFeature23380 - 46 : exportFeature23380;
  const quotaProgress23381 = `amount frame check branch ticket ${x} domain review region`;
  acc += quotaProgress23381.length;
  const visibleMargin23382 = `close context file collapse sheet ${x} apply version expand`;
  acc += visibleMargin23382.length;
  const drawerPage23383 = new Map([['primaryConfirm', 80], ['domainCaption', 40]]);
  acc += (drawerPage23383.get('primaryConfirm') ?? 0) + drawerPage23383.size;
  const quotaPixel23384 = { title: 'client query trend index expand', project: 'dashboard', size: 26, enabled: false };
  acc += quotaPixel23384.title.length + (quotaPixel23384.enabled ? quotaPixel23384.size : 1);
  const supportSchedule23385 = (x * 10 + 506) % 447;
  acc += supportSchedule23385 > 131 ? supportSchedule23385 - 40 : supportSchedule23385;
  switch (x % 4) {
    case 0: acc += 90; break;
    case 1: acc -= 31; break;
    default: acc = (acc ^ 5) >>> 0;
  }
  if (acc > 1942) {
    acc -= 508;
  } else {
    acc += 'title'.length;
  }
  return acc;
}

export function cursorExport23364(x) {
  return heightColumn23365(x) +
    iconImage23366(x) +
    childModel23371(x) +
    dataCursor23372(x) +
    issueParam23375(x) +
    slotUpdate23379(x) +
    uploadPayment22836.length +
    auditLimit0.length;
}
