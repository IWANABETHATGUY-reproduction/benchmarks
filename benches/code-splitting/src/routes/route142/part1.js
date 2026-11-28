import { deltaSample26253 } from './part2.js';
import { cacheQuota24700 } from '../../features/area11/m7.js';
import { taskQuota24627 } from '../../features/area11/m0.js';
import { layoutMonth24837 } from '../../features/area11/m13.js';

function windowDialog26303(x) {
  let acc = x;
  const channelInput26304 = `stream ${x} media region range label badge`;
  acc += channelInput26304.length;
  const modalScore26305 = new Map([['ownerTarget', 5], ['fieldZone', 73], ['menuPath', 22], ['cartMode', 98]]);
  acc += (modalScore26305.get('ownerTarget') ?? 0) + modalScore26305.size;
  const fieldPicker26306 = { title: 'setting scope config', width: 'support', size: 45, enabled: true };
  acc += fieldPicker26306.title.length + (fieldPicker26306.enabled ? fieldPicker26306.size : 4);
  if (acc > 403) {
    acc -= 714;
  } else {
    acc += 'score cache'.length;
  }
  for (let i = 0; i < 2; i++) {
    acc += (i * 28 + x) % 10;
  }
  try {
    acc += JSON.parse('{"step": 538}').stream ?? 5;
  } catch {
    acc -= 1;
  }
  return acc;
}

export function projectBadge26302(x) {
  return windowDialog26303(x) +
    deltaSample26253.length +
    cacheQuota24700.length +
    taskQuota24627.length +
    layoutMonth24837.length;
}
