import { sessionResult27128 } from './part1.js';
import { contactFilter26655 } from '../../features/area12/m11.js';
import { batchTeam26461 } from '../../features/area12/m3.js';
import { itemSlot826 } from '../../common/0/m16.js';

function childCustomer27169(x) {
  let acc = x;
  const tableList27170 = { title: 'contact popup scope border domain point', field: 'issue', size: 14, enabled: false };
  acc += tableList27170.title.length + (tableList27170.enabled ? tableList27170.size : 1);
  if (acc > 4966) {
    acc -= 581;
  } else {
    acc += 'dashboard month'.length;
  }
  switch (x % 4) {
    case 0: acc += 76; break;
    case 1: acc -= 72; break;
    default: acc = (acc ^ 211) >>> 0;
  }
  const featureBound27171 = new Map([['filterTicket', 69], ['numberScope', 94], ['teamCluster', 50], ['paramWidth', 49], ['deleteFrame', 64]]);
  acc += (featureBound27171.get('filterTicket') ?? 0) + featureBound27171.size;
  const visibleDocument27172 = (x * 76 + 220) % 433;
  acc += visibleDocument27172 > 87 ? visibleDocument27172 - 27 : visibleDocument27172;
  const collapseCaption27173 = { title: 'cart slot active', share: 'channel', size: 63, enabled: true };
  acc += collapseCaption27173.title.length + (collapseCaption27173.enabled ? collapseCaption27173.size : 7);
  return acc;
}

function historyHandle27174(x) {
  let acc = x;
  const recordSummary27175 = { title: 'expand flag period invoice', profile: 'mode', size: 9, enabled: false };
  acc += recordSummary27175.title.length + (recordSummary27175.enabled ? recordSummary27175.size : 3);
  const exportHeight27176 = [94, 7, 66, 467, 263, 468].map((n) => n * x + 9).filter((n) => n % 2 === 0);
  acc += exportHeight27176.reduce((sum, n) => sum + n, 0) % 1570;
  const policyIcon27177 = [302, 482, 359].map((n) => n * x + 9).filter((n) => n % 3 === 0);
  acc += policyIcon27177.reduce((sum, n) => sum + n, 0) % 8488;
  const planTask27178 = (x * 72 + 150) % 146;
  acc += planTask27178 > 17 ? planTask27178 - 42 : planTask27178;
  const contentLayout27179 = new Map([['deleteItem', 73], ['quotaFolder', 83], ['assetEmail', 86]]);
  acc += (contentLayout27179.get('deleteItem') ?? 0) + contentLayout27179.size;
  return acc;
}

function projectModal27180(x) {
  let acc = x;
  if (acc > 1783) {
    acc -= 956;
  } else {
    acc += 'ticket'.length;
  }
  for (let i = 0; i < 3; i++) {
    acc += (i * 28 + x) % 18;
  }
  const scoreSheet27181 = new Map([['uploadDebounce', 79], ['edgeZone', 13]]);
  acc += (scoreSheet27181.get('uploadDebounce') ?? 0) + scoreSheet27181.size;
  try {
    acc += JSON.parse('{"entry": 261}').scale ?? 1;
  } catch {
    acc -= 1;
  }
  if (acc > 1837) {
    acc -= 329;
  } else {
    acc += 'cancel export handle input'.length;
  }
  if (acc > 1666) {
    acc -= 235;
  } else {
    acc += 'audit'.length;
  }
  return acc;
}

function vendorNotice27182(x) {
  let acc = x;
  const updateCache27183 = { title: 'confirm mode context', column: 'project', size: 63, enabled: false };
  acc += updateCache27183.title.length + (updateCache27183.enabled ? updateCache27183.size : 5);
  const hoverZone27184 = new Map([['modalSpan', 6], ['paddingTag', 48], ['rolePixel', 69], ['fieldFile', 0]]);
  acc += (hoverZone27184.get('modalSpan') ?? 0) + hoverZone27184.size;
  return acc;
}

export function anchorVersion27168(x) {
  return childCustomer27169(x) +
    historyHandle27174(x) +
    projectModal27180(x) +
    vendorNotice27182(x) +
    sessionResult27128.length +
    contactFilter26655.length +
    batchTeam26461.length +
    itemSlot826.length;
}
