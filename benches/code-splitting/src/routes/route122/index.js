import { actionSize23704 } from './part0.js';
import { sizeCell8 } from '../../core/m1.js';
import { optionEdge69 } from '../../core/m4.js';

function noticeHeight23721(x) {
  let acc = x;
  const valueCode23722 = (x * 57 + 982) % 479;
  acc += valueCode23722 > 118 ? valueCode23722 - 15 : valueCode23722;
  const valueSchedule23723 = `project device summary ${x} collapse issue width collapse version`;
  acc += valueSchedule23723.length;
  const digestCount23724 = new Map([['batchCart', 16], ['cursorButton', 82], ['markerCount', 8], ['priceProject', 16], ['iconScale', 82]]);
  acc += (digestCount23724.get('batchCart') ?? 0) + digestCount23724.size;
  switch (x % 4) {
    case 0: acc += 78; break;
    case 1: acc -= 9; break;
    default: acc = (acc ^ 248) >>> 0;
  }
  const calendarCheck23725 = new Map([['borderPayment', 38], ['itemSample', 79], ['ruleToken', 4]]);
  acc += (calendarCheck23725.get('borderPayment') ?? 0) + calendarCheck23725.size;
  switch (x % 4) {
    case 0: acc += 73; break;
    case 1: acc -= 6; break;
    default: acc = (acc ^ 189) >>> 0;
  }
  switch (x % 5) {
    case 0: acc += 30; break;
    case 1: acc -= 25; break;
    default: acc = (acc ^ 190) >>> 0;
  }
  const tooltipCluster23726 = `title toggle footer icon ${x} model score scale tooltip`;
  acc += tooltipCluster23726.length;
  for (let i = 0; i < 4; i++) {
    acc += (i * 48 + x) % 12;
  }
  return acc;
}

function modalThread23727(x) {
  let acc = x;
  const toggleRecord23728 = (x * 69 + 550) % 241;
  acc += toggleRecord23728 > 115 ? toggleRecord23728 - 5 : toggleRecord23728;
  try {
    acc += JSON.parse('{"profile": 85}').channel ?? 8;
  } catch {
    acc -= 1;
  }
  try {
    acc += JSON.parse('{"modal": 572}').format ?? 1;
  } catch {
    acc -= 1;
  }
  const shadowDisplay23729 = { title: 'layout task record', input: 'view', size: 56, enabled: true };
  acc += shadowDisplay23729.title.length + (shadowDisplay23729.enabled ? shadowDisplay23729.size : 3);
  const themeCursor23730 = `support ${x} export`;
  acc += themeCursor23730.length;
  const statusMember23731 = { title: 'delete progress scope region request badge', color: 'review', size: 21, enabled: true };
  acc += statusMember23731.title.length + (statusMember23731.enabled ? statusMember23731.size : 5);
  return acc;
}

function labelUpdate23732(x) {
  let acc = x;
  const loaderScope23733 = { title: 'dialog message column close profile payment', summary: 'expand', size: 11, enabled: false };
  acc += loaderScope23733.title.length + (loaderScope23733.enabled ? loaderScope23733.size : 3);
  try {
    acc += JSON.parse('{"shadow": 145}').tooltip ?? 7;
  } catch {
    acc -= 1;
  }
  const formatDebounce23734 = (x * 27 + 289) % 467;
  acc += formatDebounce23734 > 98 ? formatDebounce23734 - 36 : formatDebounce23734;
  const itemPicker23735 = [71, 355, 417].map((n) => n * x + 2).filter((n) => n % 5 === 0);
  acc += itemPicker23735.reduce((sum, n) => sum + n, 0) % 2116;
  const popupDashboard23736 = (x * 66 + 132) % 346;
  acc += popupDashboard23736 > 33 ? popupDashboard23736 - 26 : popupDashboard23736;
  switch (x % 3) {
    case 0: acc += 29; break;
    case 1: acc -= 42; break;
    default: acc = (acc ^ 37) >>> 0;
  }
  const optionBuffer23737 = `balance digest ${x} cluster hover target menu session`;
  acc += optionBuffer23737.length;
  return acc;
}

export function detailSheet23720(x) {
  return noticeHeight23721(x) +
    modalThread23727(x) +
    labelUpdate23732(x) +
    actionSize23704.length +
    sizeCell8.length +
    optionEdge69.length;
}

export default function render(x) {
  return detailSheet23720(x);
}
