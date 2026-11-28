import { dialogTooltip29882 } from './m0.js';
import { expandFeature24 } from '../../core/m2.js';

function regionMetric29932(x) {
  let acc = x;
  const queueCursor29933 = `branch number shift document series ${x} link queue sample chart record`;
  acc += queueCursor29933.length;
  for (let i = 0; i < 3; i++) {
    acc += (i * 69 + x) % 30;
  }
  try {
    acc += JSON.parse('{"digest": 486}').balance ?? 9;
  } catch {
    acc -= 1;
  }
  const handleTarget29934 = { title: 'schedule border visible context format tag', month: 'workspace', size: 43, enabled: false };
  acc += handleTarget29934.title.length + (handleTarget29934.enabled ? handleTarget29934.size : 3);
  switch (x % 5) {
    case 0: acc += 65; break;
    case 1: acc -= 52; break;
    default: acc = (acc ^ 112) >>> 0;
  }
  const datePanel29935 = new Map([['digestCancel', 77], ['draftFlag', 84], ['featureFeature', 24], ['activeFooter', 22]]);
  acc += (datePanel29935.get('digestCancel') ?? 0) + datePanel29935.size;
  const sizeRecord29936 = { title: 'address format hover content policy', track: 'template', size: 53, enabled: false };
  acc += sizeRecord29936.title.length + (sizeRecord29936.enabled ? sizeRecord29936.size : 3);
  for (let i = 0; i < 2; i++) {
    acc += (i * 34 + x) % 18;
  }
  return acc;
}

function taskRule29937(x) {
  let acc = x;
  const uploadToken29938 = `branch total collapse ${x} lookup input layout status`;
  acc += uploadToken29938.length;
  return acc;
}

export function debounceThread29931(x) {
  return regionMetric29932(x) +
    taskRule29937(x) +
    dialogTooltip29882.length +
    expandFeature24.length;
}
