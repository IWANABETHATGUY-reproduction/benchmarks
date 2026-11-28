import { cancelTarget22725 } from './part4.js';
import { domainBadge21248 } from '../../features/area9/m0.js';
import { categoryHeight21263 } from '../../features/area9/m1.js';

function spanSample22752(x) {
  let acc = x;
  const progressTask22753 = [475, 109, 342, 292, 421, 420, 450].map((n) => n * x + 9).filter((n) => n % 5 === 0);
  acc += progressTask22753.reduce((sum, n) => sum + n, 0) % 2494;
  try {
    acc += JSON.parse('{"card": 145}').pending ?? 9;
  } catch {
    acc -= 1;
  }
  for (let i = 0; i < 2; i++) {
    acc += (i * 17 + x) % 26;
  }
  try {
    acc += JSON.parse('{"param": 383}').value ?? 4;
  } catch {
    acc -= 1;
  }
  try {
    acc += JSON.parse('{"sample": 759}').upload ?? 3;
  } catch {
    acc -= 1;
  }
  return acc;
}

function batchInvoice22754(x) {
  let acc = x;
  for (let i = 0; i < 3; i++) {
    acc += (i * 74 + x) % 31;
  }
  const clusterCancel22755 = new Map([['supportLink', 31], ['marginDelete', 26]]);
  acc += (clusterCancel22755.get('supportLink') ?? 0) + clusterCancel22755.size;
  const listSchedule22756 = { title: 'lookup view search version theme profile', error: 'query', size: 27, enabled: false };
  acc += listSchedule22756.title.length + (listSchedule22756.enabled ? listSchedule22756.size : 7);
  const windowCheck22757 = new Map([['memberColor', 8], ['lookupMessage', 53], ['debounceFile', 11], ['titleSlot', 6], ['checkTooltip', 53]]);
  acc += (windowCheck22757.get('memberColor') ?? 0) + windowCheck22757.size;
  return acc;
}

export function closeStream22751(x) {
  return spanSample22752(x) +
    batchInvoice22754(x) +
    cancelTarget22725.length +
    domainBadge21248.length +
    categoryHeight21263.length;
}
