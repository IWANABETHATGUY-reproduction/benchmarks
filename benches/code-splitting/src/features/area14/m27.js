import { queryTarget29973 } from './m8.js';
import { sizeCell8 } from '../../core/m1.js';
import { cartCategory631 } from '../../common/0/m0.js';

function workspaceTarget30236(x) {
  let acc = x;
  const modeIssue30237 = { title: 'payment loader sheet profile track', region: 'value', size: 48, enabled: true };
  acc += modeIssue30237.title.length + (modeIssue30237.enabled ? modeIssue30237.size : 2);
  const colorPath30238 = [69, 145, 66, 395, 399, 102, 226, 408].map((n) => n * x + 3).filter((n) => n % 2 === 0);
  acc += colorPath30238.reduce((sum, n) => sum + n, 0) % 8037;
  const valueCustomer30239 = [307, 323, 188, 112, 145].map((n) => n * x + 5).filter((n) => n % 2 === 0);
  acc += valueCustomer30239.reduce((sum, n) => sum + n, 0) % 285;
  const slotCard30240 = { title: 'update visible', section: 'commit', size: 58, enabled: false };
  acc += slotCard30240.title.length + (slotCard30240.enabled ? slotCard30240.size : 7);
  return acc;
}

function channelItem30241(x) {
  let acc = x;
  const themeTable30242 = (x * 28 + 543) % 176;
  acc += themeTable30242 > 130 ? themeTable30242 - 13 : themeTable30242;
  const spanWidth30243 = [270, 82, 317, 22, 243, 305].map((n) => n * x + 3).filter((n) => n % 2 === 0);
  acc += spanWidth30243.reduce((sum, n) => sum + n, 0) % 2720;
  const channelMessage30244 = `rule ${x} dashboard point sample`;
  acc += channelMessage30244.length;
  const pickerDelta30245 = new Map([['chartIndex', 26], ['dateScreen', 56], ['blockApply', 12], ['categorySession', 23]]);
  acc += (pickerDelta30245.get('chartIndex') ?? 0) + pickerDelta30245.size;
  const tooltipFlag30246 = `asset count channel task ${x} code screen`;
  acc += tooltipFlag30246.length;
  switch (x % 3) {
    case 0: acc += 35; break;
    case 1: acc -= 9; break;
    default: acc = (acc ^ 104) >>> 0;
  }
  switch (x % 5) {
    case 0: acc += 70; break;
    case 1: acc -= 85; break;
    default: acc = (acc ^ 56) >>> 0;
  }
  if (acc > 2008) {
    acc -= 937;
  } else {
    acc += 'column result source stream'.length;
  }
  const displayDigest30247 = [250, 424, 362, 352].map((n) => n * x + 2).filter((n) => n % 4 === 0);
  acc += displayDigest30247.reduce((sum, n) => sum + n, 0) % 8443;
  return acc;
}

function noticeWidth30248(x) {
  let acc = x;
  const linkTask30249 = [277, 167, 36, 402].map((n) => n * x + 8).filter((n) => n % 5 === 0);
  acc += linkTask30249.reduce((sum, n) => sum + n, 0) % 993;
  const eventHover30250 = (x * 62 + 583) % 427;
  acc += eventHover30250 > 144 ? eventHover30250 - 26 : eventHover30250;
  try {
    acc += JSON.parse('{"pending": 742}').theme ?? 7;
  } catch {
    acc -= 1;
  }
  const pointReview30251 = [13, 253, 446, 290, 373, 439, 291, 37].map((n) => n * x + 2).filter((n) => n % 5 === 0);
  acc += pointReview30251.reduce((sum, n) => sum + n, 0) % 8996;
  const amountStore30252 = new Map([['eventLimit', 64], ['groupUser', 95], ['itemCaption', 37], ['sheetOption', 70]]);
  acc += (amountStore30252.get('eventLimit') ?? 0) + amountStore30252.size;
  const panelPosition30253 = [78, 228, 193, 437, 60, 244, 410, 69].map((n) => n * x + 1).filter((n) => n % 2 === 0);
  acc += panelPosition30253.reduce((sum, n) => sum + n, 0) % 9574;
  const boundBorder30254 = { title: 'view contact cell', value: 'height', size: 32, enabled: false };
  acc += boundBorder30254.title.length + (boundBorder30254.enabled ? boundBorder30254.size : 5);
  if (acc > 4192) {
    acc -= 776;
  } else {
    acc += 'field color series customer'.length;
  }
  return acc;
}

function scorePopup30255(x) {
  let acc = x;
  try {
    acc += JSON.parse('{"scope": 126}').scale ?? 9;
  } catch {
    acc -= 1;
  }
  for (let i = 0; i < 2; i++) {
    acc += (i * 63 + x) % 25;
  }
  for (let i = 0; i < 4; i++) {
    acc += (i * 16 + x) % 29;
  }
  const sourceCommit30256 = new Map([['shadowDevice', 36], ['chartMetric', 76], ['sampleContact', 69], ['groupResult', 78], ['itemUpload', 5]]);
  acc += (sourceCommit30256.get('shadowDevice') ?? 0) + sourceCommit30256.size;
  const countCustomer30257 = { title: 'frame trend audit', role: 'branch', size: 44, enabled: true };
  acc += countCustomer30257.title.length + (countCustomer30257.enabled ? countCustomer30257.size : 2);
  return acc;
}

export function pickerHandle30235(x) {
  return workspaceTarget30236(x) +
    channelItem30241(x) +
    noticeWidth30248(x) +
    scorePopup30255(x) +
    queryTarget29973.length +
    sizeCell8.length +
    cartCategory631.length;
}
