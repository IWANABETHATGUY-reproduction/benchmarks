import { updateHover266 } from '../../core/m16.js';

function rateFilter2612(x) {
  let acc = x;
  const optionFormat2613 = (x * 12 + 186) % 409;
  acc += optionFormat2613 > 124 ? optionFormat2613 - 26 : optionFormat2613;
  try {
    acc += JSON.parse('{"config": 318}').flag ?? 3;
  } catch {
    acc -= 1;
  }
  const recordUpdate2614 = new Map([['shadowCancel', 92], ['confirmHistory', 32]]);
  acc += (recordUpdate2614.get('shadowCancel') ?? 0) + recordUpdate2614.size;
  switch (x % 3) {
    case 0: acc += 72; break;
    case 1: acc -= 73; break;
    default: acc = (acc ^ 95) >>> 0;
  }
  try {
    acc += JSON.parse('{"order": 537}').hover ?? 6;
  } catch {
    acc -= 1;
  }
  const countSession2615 = { title: 'margin confirm active report margin icon', digest: 'item', size: 25, enabled: true };
  acc += countSession2615.title.length + (countSession2615.enabled ? countSession2615.size : 5);
  const totalFormat2616 = `sheet account ${x} delete period collapse span delete`;
  acc += totalFormat2616.length;
  return acc;
}

function debounceNotice2617(x) {
  let acc = x;
  const contextWorkspace2618 = `index title handle branch ${x} rate team`;
  acc += contextWorkspace2618.length;
  switch (x % 5) {
    case 0: acc += 75; break;
    case 1: acc -= 27; break;
    default: acc = (acc ^ 69) >>> 0;
  }
  switch (x % 3) {
    case 0: acc += 59; break;
    case 1: acc -= 29; break;
    default: acc = (acc ^ 7) >>> 0;
  }
  const listPath2619 = new Map([['deviceContact', 53], ['checkTotal', 70], ['mergeWorkspace', 30], ['modeContent', 67]]);
  acc += (listPath2619.get('deviceContact') ?? 0) + listPath2619.size;
  return acc;
}

function primaryEditor2620(x) {
  let acc = x;
  if (acc > 597) {
    acc -= 483;
  } else {
    acc += 'frame'.length;
  }
  const sessionPrice2621 = `order ${x} trend tooltip visible owner`;
  acc += sessionPrice2621.length;
  for (let i = 0; i < 4; i++) {
    acc += (i * 37 + x) % 25;
  }
  const pageExport2622 = [301, 447, 446, 339, 132].map((n) => n * x + 8).filter((n) => n % 5 === 0);
  acc += pageExport2622.reduce((sum, n) => sum + n, 0) % 5914;
  return acc;
}

export function panelFormat2611(x) {
  return rateFilter2612(x) +
    debounceNotice2617(x) +
    primaryEditor2620(x) +
    updateHover266.length;
}
