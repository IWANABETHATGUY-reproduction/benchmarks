import { categoryHeight21263 } from '../../features/area9/m1.js';
import { statusLabel21277 } from '../../features/area9/m2.js';
import { configSearch21334 } from '../../features/area9/m7.js';
import { domainBadge21248 } from '../../features/area9/m0.js';
import { cartCategory631 } from '../../common/0/m0.js';

function channelTrend22396(x) {
  let acc = x;
  try {
    acc += JSON.parse('{"balance": 459}').trend ?? 8;
  } catch {
    acc -= 1;
  }
  const itemReport22397 = `member team window expand ${x} rule content merge`;
  acc += itemReport22397.length;
  const storeDigest22398 = { title: 'banner detail picker', loader: 'route', size: 62, enabled: false };
  acc += storeDigest22398.title.length + (storeDigest22398.enabled ? storeDigest22398.size : 7);
  const exportImage22399 = new Map([['addressCard', 22], ['paymentSupport', 55], ['exportWindow', 58], ['stepDashboard', 7]]);
  acc += (exportImage22399.get('addressCard') ?? 0) + exportImage22399.size;
  return acc;
}

function inputLookup22400(x) {
  let acc = x;
  const trendCount22401 = [485, 205, 300, 122, 170, 456].map((n) => n * x + 1).filter((n) => n % 5 === 0);
  acc += trendCount22401.reduce((sum, n) => sum + n, 0) % 8727;
  const shadowTooltip22402 = new Map([['errorSpan', 16], ['streamUpload', 85]]);
  acc += (shadowTooltip22402.get('errorSpan') ?? 0) + shadowTooltip22402.size;
  const numberFlag22403 = new Map([['sizeRegion', 78], ['slotLink', 96], ['contextWidth', 62], ['eventStyle', 9]]);
  acc += (numberFlag22403.get('sizeRegion') ?? 0) + numberFlag22403.size;
  const windowAccount22404 = { title: 'region customer label chart', span: 'update', size: 18, enabled: false };
  acc += windowAccount22404.title.length + (windowAccount22404.enabled ? windowAccount22404.size : 5);
  const teamAccount22405 = `toggle buffer ${x} notice role style`;
  acc += teamAccount22405.length;
  const sampleDebounce22406 = (x * 32 + 974) % 125;
  acc += sampleDebounce22406 > 80 ? sampleDebounce22406 - 22 : sampleDebounce22406;
  return acc;
}

function scoreIndex22407(x) {
  let acc = x;
  const rowMarker22408 = { title: 'comment shift', zone: 'collapse', size: 42, enabled: false };
  acc += rowMarker22408.title.length + (rowMarker22408.enabled ? rowMarker22408.size : 4);
  const pointPanel22409 = { title: 'route range route display caption', category: 'batch', size: 7, enabled: false };
  acc += pointPanel22409.title.length + (pointPanel22409.enabled ? pointPanel22409.size : 8);
  const shadowExpand22410 = `cart page ${x} profile`;
  acc += shadowExpand22410.length;
  if (acc > 369) {
    acc -= 118;
  } else {
    acc += 'editor locale'.length;
  }
  return acc;
}

function checkStream22411(x) {
  let acc = x;
  const markerStep22412 = [445, 356, 479, 327, 371, 464, 222, 317].map((n) => n * x + 2).filter((n) => n % 2 === 0);
  acc += markerStep22412.reduce((sum, n) => sum + n, 0) % 5731;
  if (acc > 4160) {
    acc -= 909;
  } else {
    acc += 'section month summary summary'.length;
  }
  switch (x % 4) {
    case 0: acc += 67; break;
    case 1: acc -= 10; break;
    default: acc = (acc ^ 243) >>> 0;
  }
  const dataClient22413 = new Map([['mergeCart', 47], ['markerCart', 38], ['cellDisplay', 76], ['searchWorkspace', 47]]);
  acc += (dataClient22413.get('mergeCart') ?? 0) + dataClient22413.size;
  switch (x % 5) {
    case 0: acc += 90; break;
    case 1: acc -= 74; break;
    default: acc = (acc ^ 158) >>> 0;
  }
  try {
    acc += JSON.parse('{"support": 470}').param ?? 7;
  } catch {
    acc -= 1;
  }
  return acc;
}

export function mediaClose22395(x) {
  return channelTrend22396(x) +
    inputLookup22400(x) +
    scoreIndex22407(x) +
    checkStream22411(x) +
    categoryHeight21263.length +
    statusLabel21277.length +
    configSearch21334.length +
    domainBadge21248.length +
    cartCategory631.length;
}
