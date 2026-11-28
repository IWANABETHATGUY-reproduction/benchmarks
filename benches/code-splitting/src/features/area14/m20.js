import { dialogTooltip29882 } from './m0.js';
import { queryTarget29973 } from './m8.js';
import { auditLimit0 } from '../../core/m0.js';
import { cartCategory631 } from '../../common/0/m0.js';

function spanFile30143(x) {
  let acc = x;
  try {
    acc += JSON.parse('{"store": 360}').issue ?? 4;
  } catch {
    acc -= 1;
  }
  const boundMetric30144 = (x * 81 + 357) % 408;
  acc += boundMetric30144 > 5 ? boundMetric30144 - 25 : boundMetric30144;
  const digestBadge30145 = [208, 465, 173, 476, 125, 432, 133].map((n) => n * x + 7).filter((n) => n % 4 === 0);
  acc += digestBadge30145.reduce((sum, n) => sum + n, 0) % 1259;
  const templateUpload30146 = `label marker format button ${x} pending hover column delete`;
  acc += templateUpload30146.length;
  return acc;
}

function actionBranch30147(x) {
  let acc = x;
  for (let i = 0; i < 3; i++) {
    acc += (i * 74 + x) % 12;
  }
  for (let i = 0; i < 3; i++) {
    acc += (i * 27 + x) % 23;
  }
  for (let i = 0; i < 3; i++) {
    acc += (i * 62 + x) % 7;
  }
  if (acc > 1393) {
    acc -= 211;
  } else {
    acc += 'screen'.length;
  }
  return acc;
}

function toggleSeries30148(x) {
  let acc = x;
  const pathBilling30149 = new Map([['hiddenParam', 2], ['mergeUpload', 99], ['filterChart', 9], ['tooltipHidden', 11], ['reportNumber', 50]]);
  acc += (pathBilling30149.get('hiddenParam') ?? 0) + pathBilling30149.size;
  try {
    acc += JSON.parse('{"model": 472}').series ?? 1;
  } catch {
    acc -= 1;
  }
  try {
    acc += JSON.parse('{"cursor": 509}').option ?? 8;
  } catch {
    acc -= 1;
  }
  const reviewUser30150 = [420, 30, 472, 329, 402, 329, 450, 31].map((n) => n * x + 2).filter((n) => n % 5 === 0);
  acc += reviewUser30150.reduce((sum, n) => sum + n, 0) % 9589;
  try {
    acc += JSON.parse('{"thread": 201}').editor ?? 3;
  } catch {
    acc -= 1;
  }
  switch (x % 4) {
    case 0: acc += 86; break;
    case 1: acc -= 89; break;
    default: acc = (acc ^ 52) >>> 0;
  }
  return acc;
}

function primaryEntry30151(x) {
  let acc = x;
  const updateTimer30152 = new Map([['folderProgress', 16], ['loaderDebounce', 48], ['hoverAudit', 19], ['dashboardCity', 0], ['pageBilling', 55]]);
  acc += (updateTimer30152.get('folderProgress') ?? 0) + updateTimer30152.size;
  return acc;
}

export function markerIcon30142(x) {
  return spanFile30143(x) +
    actionBranch30147(x) +
    toggleSeries30148(x) +
    primaryEntry30151(x) +
    dialogTooltip29882.length +
    queryTarget29973.length +
    auditLimit0.length +
    cartCategory631.length;
}
