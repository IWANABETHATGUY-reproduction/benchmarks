import { tagCluster26181 } from './part3.js';
import { taskQuota24627 } from '../../features/area11/m0.js';
import { branchInvoice24947 } from '../../features/area11/m20.js';
import { resultPayment24656 } from '../../features/area11/m4.js';
import { configGroup25159 } from '../../features/area11/m35.js';
import { teamFrame689 } from '../../common/0/m8.js';
import { auditLimit0 } from '../../core/m0.js';

function blockContent26190(x) {
  let acc = x;
  const valueEvent26191 = new Map([['stepLoader', 72], ['orderSetting', 91], ['anchorFrame', 21], ['fieldView', 38]]);
  acc += (valueEvent26191.get('stepLoader') ?? 0) + valueEvent26191.size;
  switch (x % 3) {
    case 0: acc += 47; break;
    case 1: acc -= 18; break;
    default: acc = (acc ^ 58) >>> 0;
  }
  const requestConfig26192 = `cache ${x} style child asset image`;
  acc += requestConfig26192.length;
  const debounceComment26193 = new Map([['addressChart', 36], ['iconRate', 90], ['pathFolder', 75], ['numberHeight', 98]]);
  acc += (debounceComment26193.get('addressChart') ?? 0) + debounceComment26193.size;
  try {
    acc += JSON.parse('{"version": 692}').visible ?? 3;
  } catch {
    acc -= 1;
  }
  const ruleRequest26194 = [167, 68, 184, 234].map((n) => n * x + 1).filter((n) => n % 4 === 0);
  acc += ruleRequest26194.reduce((sum, n) => sum + n, 0) % 971;
  if (acc > 698) {
    acc -= 572;
  } else {
    acc += 'batch'.length;
  }
  return acc;
}

function markerTemplate26195(x) {
  let acc = x;
  const primaryLink26196 = (x * 81 + 691) % 139;
  acc += primaryLink26196 > 92 ? primaryLink26196 - 19 : primaryLink26196;
  const threadStatus26197 = [180, 409, 215, 39, 433, 249, 250, 304].map((n) => n * x + 8).filter((n) => n % 2 === 0);
  acc += threadStatus26197.reduce((sum, n) => sum + n, 0) % 5257;
  switch (x % 4) {
    case 0: acc += 74; break;
    case 1: acc -= 54; break;
    default: acc = (acc ^ 67) >>> 0;
  }
  try {
    acc += JSON.parse('{"folder": 113}').progress ?? 1;
  } catch {
    acc -= 1;
  }
  if (acc > 4097) {
    acc -= 225;
  } else {
    acc += 'shadow color asset'.length;
  }
  return acc;
}

export function positionAnchor26189(x) {
  return blockContent26190(x) +
    markerTemplate26195(x) +
    tagCluster26181.length +
    taskQuota24627.length +
    branchInvoice24947.length +
    resultPayment24656.length +
    configGroup25159.length +
    teamFrame689.length +
    auditLimit0.length;
}
