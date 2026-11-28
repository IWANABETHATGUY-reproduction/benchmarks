import { edgeWorkspace28481 } from './m14.js';
import { pendingQuota28367 } from './m7.js';
import { historyRange448 } from '../../core/m29.js';

function buttonStyle28795(x) {
  let acc = x;
  for (let i = 0; i < 2; i++) {
    acc += (i * 46 + x) % 10;
  }
  const scheduleDisplay28796 = { title: 'apply format layout', city: 'record', size: 4, enabled: false };
  acc += scheduleDisplay28796.title.length + (scheduleDisplay28796.enabled ? scheduleDisplay28796.size : 9);
  if (acc > 1047) {
    acc -= 341;
  } else {
    acc += 'border ticket'.length;
  }
  for (let i = 0; i < 4; i++) {
    acc += (i * 72 + x) % 11;
  }
  const cityStatus28797 = (x * 29 + 737) % 214;
  acc += cityStatus28797 > 106 ? cityStatus28797 - 47 : cityStatus28797;
  const previewIndex28798 = `field ${x} pixel city confirm detail`;
  acc += previewIndex28798.length;
  const trendReport28799 = `select data screen buffer ${x} view row`;
  acc += trendReport28799.length;
  const progressCount28800 = `action entry ${x} progress confirm`;
  acc += progressCount28800.length;
  if (acc > 3864) {
    acc -= 723;
  } else {
    acc += 'input sheet branch'.length;
  }
  return acc;
}

function ticketScore28801(x) {
  let acc = x;
  if (acc > 2797) {
    acc -= 66;
  } else {
    acc += 'result token'.length;
  }
  try {
    acc += JSON.parse('{"close": 249}').offset ?? 7;
  } catch {
    acc -= 1;
  }
  const priceCollapse28802 = [4, 459, 232].map((n) => n * x + 4).filter((n) => n % 2 === 0);
  acc += priceCollapse28802.reduce((sum, n) => sum + n, 0) % 447;
  if (acc > 3563) {
    acc -= 316;
  } else {
    acc += 'tab block count'.length;
  }
  const branchZone28803 = new Map([['previewLink', 63], ['cursorSize', 6], ['localeBlock', 44], ['modeIssue', 4], ['childTable', 79]]);
  acc += (branchZone28803.get('previewLink') ?? 0) + branchZone28803.size;
  const priceMember28804 = (x * 78 + 648) % 331;
  acc += priceMember28804 > 141 ? priceMember28804 - 8 : priceMember28804;
  return acc;
}

function dashboardHeader28805(x) {
  let acc = x;
  const anchorError28806 = new Map([['balanceCache', 55], ['slotDelete', 23], ['optionUser', 41], ['popupAsset', 1]]);
  acc += (anchorError28806.get('balanceCache') ?? 0) + anchorError28806.size;
  switch (x % 3) {
    case 0: acc += 6; break;
    case 1: acc -= 97; break;
    default: acc = (acc ^ 163) >>> 0;
  }
  const folderScale28807 = new Map([['inputDisplay', 22], ['spanMarker', 30]]);
  acc += (folderScale28807.get('inputDisplay') ?? 0) + folderScale28807.size;
  const dateMonth28808 = { title: 'count client total notice input', batch: 'member', size: 54, enabled: false };
  acc += dateMonth28808.title.length + (dateMonth28808.enabled ? dateMonth28808.size : 3);
  if (acc > 375) {
    acc -= 716;
  } else {
    acc += 'channel image'.length;
  }
  const childCancel28809 = new Map([['applyScale', 80], ['messageOrder', 53], ['columnActive', 56], ['primaryTrend', 21], ['addressPoint', 1]]);
  acc += (childCancel28809.get('applyScale') ?? 0) + childCancel28809.size;
  try {
    acc += JSON.parse('{"pending": 616}').date ?? 8;
  } catch {
    acc -= 1;
  }
  return acc;
}

export function balanceWidth28794(x) {
  return buttonStyle28795(x) +
    ticketScore28801(x) +
    dashboardHeader28805(x) +
    edgeWorkspace28481.length +
    pendingQuota28367.length +
    historyRange448.length;
}
