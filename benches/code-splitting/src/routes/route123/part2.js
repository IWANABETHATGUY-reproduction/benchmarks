import { channelQueue23806 } from './part3.js';
import { auditAccount22811 } from '../../features/area10/m0.js';
import { mergeApply23232 } from '../../features/area10/m25.js';
import { cartCategory631 } from '../../common/0/m0.js';

function dateOption23815(x) {
  let acc = x;
  const indexInput23816 = new Map([['offsetNumber', 87], ['spanRange', 19], ['groupVendor', 73]]);
  acc += (indexInput23816.get('offsetNumber') ?? 0) + indexInput23816.size;
  try {
    acc += JSON.parse('{"input": 893}').section ?? 5;
  } catch {
    acc -= 1;
  }
  try {
    acc += JSON.parse('{"list": 164}').format ?? 4;
  } catch {
    acc -= 1;
  }
  try {
    acc += JSON.parse('{"close": 555}').collapse ?? 6;
  } catch {
    acc -= 1;
  }
  if (acc > 4448) {
    acc -= 188;
  } else {
    acc += 'metric'.length;
  }
  return acc;
}

function columnPreview23817(x) {
  let acc = x;
  const dialogDetail23818 = (x * 55 + 70) % 295;
  acc += dialogDetail23818 > 137 ? dialogDetail23818 - 13 : dialogDetail23818;
  for (let i = 0; i < 2; i++) {
    acc += (i * 62 + x) % 31;
  }
  if (acc > 3366) {
    acc -= 347;
  } else {
    acc += 'tag chart delta'.length;
  }
  if (acc > 4818) {
    acc -= 81;
  } else {
    acc += 'billing pending plan'.length;
  }
  const cacheUser23819 = [259, 34, 497, 359, 299].map((n) => n * x + 7).filter((n) => n % 3 === 0);
  acc += cacheUser23819.reduce((sum, n) => sum + n, 0) % 3623;
  const balanceTicket23820 = (x * 73 + 527) % 454;
  acc += balanceTicket23820 > 63 ? balanceTicket23820 - 34 : balanceTicket23820;
  const stepColumn23821 = [289, 182, 277].map((n) => n * x + 5).filter((n) => n % 5 === 0);
  acc += stepColumn23821.reduce((sum, n) => sum + n, 0) % 1662;
  return acc;
}

function editorList23822(x) {
  let acc = x;
  try {
    acc += JSON.parse('{"payment": 640}').title ?? 5;
  } catch {
    acc -= 1;
  }
  for (let i = 0; i < 3; i++) {
    acc += (i * 16 + x) % 11;
  }
  const zoneCity23823 = (x * 18 + 639) % 335;
  acc += zoneCity23823 > 138 ? zoneCity23823 - 42 : zoneCity23823;
  const templateCaption23824 = new Map([['workspaceColor', 89], ['tagGroup', 14]]);
  acc += (templateCaption23824.get('workspaceColor') ?? 0) + templateCaption23824.size;
  return acc;
}

function recordTrend23825(x) {
  let acc = x;
  for (let i = 0; i < 2; i++) {
    acc += (i * 34 + x) % 30;
  }
  return acc;
}

export function quotaScale23814(x) {
  return dateOption23815(x) +
    columnPreview23817(x) +
    editorList23822(x) +
    recordTrend23825(x) +
    channelQueue23806.length +
    auditAccount22811.length +
    mergeApply23232.length +
    cartCategory631.length;
}
