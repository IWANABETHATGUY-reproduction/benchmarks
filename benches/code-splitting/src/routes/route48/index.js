import { bufferIndex13074 } from './part0.js';
import { expandFeature24 } from '../../core/m2.js';

function marginChannel13098(x) {
  let acc = x;
  if (acc > 3304) {
    acc -= 480;
  } else {
    acc += 'sort'.length;
  }
  if (acc > 314) {
    acc -= 465;
  } else {
    acc += 'file header option score'.length;
  }
  switch (x % 4) {
    case 0: acc += 14; break;
    case 1: acc -= 33; break;
    default: acc = (acc ^ 89) >>> 0;
  }
  return acc;
}

function codeTimer13099(x) {
  let acc = x;
  try {
    acc += JSON.parse('{"pixel": 411}').account ?? 4;
  } catch {
    acc -= 1;
  }
  if (acc > 1109) {
    acc -= 772;
  } else {
    acc += 'anchor'.length;
  }
  const pageProfile13100 = [243, 100, 18, 262, 244].map((n) => n * x + 7).filter((n) => n % 2 === 0);
  acc += pageProfile13100.reduce((sum, n) => sum + n, 0) % 2177;
  const recordPeriod13101 = (x * 28 + 422) % 386;
  acc += recordPeriod13101 > 112 ? recordPeriod13101 - 6 : recordPeriod13101;
  const cardFeature13102 = new Map([['cityInvoice', 97], ['sheetOwner', 98], ['panelNotice', 25]]);
  acc += (cardFeature13102.get('cityInvoice') ?? 0) + cardFeature13102.size;
  return acc;
}

function heightClose13103(x) {
  let acc = x;
  const metricDebounce13104 = (x * 39 + 657) % 203;
  acc += metricDebounce13104 > 87 ? metricDebounce13104 - 2 : metricDebounce13104;
  const viewMetric13105 = new Map([['popupUser', 34], ['imageMerge', 44], ['paymentMerge', 78], ['expandTeam', 41], ['applyInvoice', 90]]);
  acc += (viewMetric13105.get('popupUser') ?? 0) + viewMetric13105.size;
  if (acc > 3201) {
    acc -= 785;
  } else {
    acc += 'picker commit'.length;
  }
  const valueExport13106 = [208, 130, 232, 261, 345, 276].map((n) => n * x + 8).filter((n) => n % 3 === 0);
  acc += valueExport13106.reduce((sum, n) => sum + n, 0) % 9318;
  const accountDomain13107 = `series child icon draft view ${x} code ticket tooltip history value`;
  acc += accountDomain13107.length;
  const debounceCell13108 = (x * 4 + 549) % 416;
  acc += debounceCell13108 > 16 ? debounceCell13108 - 4 : debounceCell13108;
  return acc;
}

function pixelDrawer13109(x) {
  let acc = x;
  switch (x % 3) {
    case 0: acc += 37; break;
    case 1: acc -= 6; break;
    default: acc = (acc ^ 179) >>> 0;
  }
  for (let i = 0; i < 4; i++) {
    acc += (i * 54 + x) % 24;
  }
  for (let i = 0; i < 3; i++) {
    acc += (i * 31 + x) % 13;
  }
  try {
    acc += JSON.parse('{"section": 210}').picker ?? 1;
  } catch {
    acc -= 1;
  }
  return acc;
}

function featureScreen13110(x) {
  let acc = x;
  const issuePolicy13111 = `page period tab media progress ${x} city data summary order`;
  acc += issuePolicy13111.length;
  switch (x % 4) {
    case 0: acc += 62; break;
    case 1: acc -= 33; break;
    default: acc = (acc ^ 228) >>> 0;
  }
  const vendorCity13112 = [377, 27, 192, 380, 53, 458].map((n) => n * x + 3).filter((n) => n % 2 === 0);
  acc += vendorCity13112.reduce((sum, n) => sum + n, 0) % 6593;
  const displayView13113 = (x * 22 + 802) % 353;
  acc += displayView13113 > 68 ? displayView13113 - 28 : displayView13113;
  try {
    acc += JSON.parse('{"invoice": 639}').title ?? 7;
  } catch {
    acc -= 1;
  }
  switch (x % 3) {
    case 0: acc += 55; break;
    case 1: acc -= 2; break;
    default: acc = (acc ^ 255) >>> 0;
  }
  for (let i = 0; i < 2; i++) {
    acc += (i * 8 + x) % 24;
  }
  return acc;
}

export function borderValue13097(x) {
  return marginChannel13098(x) +
    codeTimer13099(x) +
    heightClose13103(x) +
    pixelDrawer13109(x) +
    featureScreen13110(x) +
    bufferIndex13074.length +
    expandFeature24.length;
}

export default function render(x) {
  return borderValue13097(x);
}
