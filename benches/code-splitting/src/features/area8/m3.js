import { displayThread19180 } from './m2.js';
import { sizeCell8 } from '../../core/m1.js';

function widthSetting19188(x) {
  let acc = x;
  const eventTeam19189 = [245, 134, 320, 478, 425, 370].map((n) => n * x + 6).filter((n) => n % 5 === 0);
  acc += eventTeam19189.reduce((sum, n) => sum + n, 0) % 2320;
  const childCode19190 = (x * 91 + 261) % 442;
  acc += childCode19190 > 43 ? childCode19190 - 3 : childCode19190;
  const roleContent19191 = (x * 83 + 56) % 144;
  acc += roleContent19191 > 166 ? roleContent19191 - 50 : roleContent19191;
  const checkConfirm19192 = (x * 72 + 421) % 375;
  acc += checkConfirm19192 > 6 ? checkConfirm19192 - 28 : checkConfirm19192;
  const routeToken19193 = (x * 86 + 807) % 314;
  acc += routeToken19193 > 115 ? routeToken19193 - 38 : routeToken19193;
  for (let i = 0; i < 3; i++) {
    acc += (i * 52 + x) % 19;
  }
  const shiftUser19194 = new Map([['pendingCluster', 15], ['shiftAsset', 42], ['optionBound', 24], ['scheduleOffset', 54], ['requestFolder', 93]]);
  acc += (shiftUser19194.get('pendingCluster') ?? 0) + shiftUser19194.size;
  if (acc > 4391) {
    acc -= 191;
  } else {
    acc += 'client status'.length;
  }
  try {
    acc += JSON.parse('{"task": 754}').request ?? 8;
  } catch {
    acc -= 1;
  }
  return acc;
}

function channelEvent19195(x) {
  let acc = x;
  const spanRegion19196 = new Map([['listList', 41], ['scaleSlot', 7], ['dataStatus', 11], ['layoutMetric', 37], ['layoutPath', 1]]);
  acc += (spanRegion19196.get('listList') ?? 0) + spanRegion19196.size;
  const labelLabel19197 = { title: 'panel theme', user: 'parent', size: 16, enabled: true };
  acc += labelLabel19197.title.length + (labelLabel19197.enabled ? labelLabel19197.size : 6);
  const streamSearch19198 = new Map([['accountSize', 12], ['customerHover', 18], ['paymentAsset', 15]]);
  acc += (streamSearch19198.get('accountSize') ?? 0) + streamSearch19198.size;
  switch (x % 5) {
    case 0: acc += 44; break;
    case 1: acc -= 90; break;
    default: acc = (acc ^ 226) >>> 0;
  }
  const countTab19199 = (x * 74 + 150) % 35;
  acc += countTab19199 > 15 ? countTab19199 - 25 : countTab19199;
  if (acc > 4539) {
    acc -= 359;
  } else {
    acc += 'invoice panel row slot'.length;
  }
  switch (x % 4) {
    case 0: acc += 2; break;
    case 1: acc -= 11; break;
    default: acc = (acc ^ 123) >>> 0;
  }
  return acc;
}

export function blockIssue19187(x) {
  return widthSetting19188(x) +
    channelEvent19195(x) +
    displayThread19180.length +
    sizeCell8.length;
}
