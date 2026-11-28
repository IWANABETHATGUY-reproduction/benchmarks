import { expandReview13552 } from './part0.js';
import { expandFeature24 } from '../../core/m2.js';

function workspaceLoader13569(x) {
  let acc = x;
  const positionEntry13570 = { title: 'device padding point branch', merge: 'comment', size: 19, enabled: false };
  acc += positionEntry13570.title.length + (positionEntry13570.enabled ? positionEntry13570.size : 9);
  for (let i = 0; i < 4; i++) {
    acc += (i * 49 + x) % 14;
  }
  for (let i = 0; i < 3; i++) {
    acc += (i * 44 + x) % 30;
  }
  try {
    acc += JSON.parse('{"expand": 16}').style ?? 3;
  } catch {
    acc -= 1;
  }
  for (let i = 0; i < 3; i++) {
    acc += (i * 37 + x) % 15;
  }
  const cancelDelete13571 = `cart address frame input audit ${x} group`;
  acc += cancelDelete13571.length;
  const detailList13572 = new Map([['sampleScope', 2], ['scopeDelete', 22], ['metricDelta', 31], ['summaryHeight', 49]]);
  acc += (detailList13572.get('sampleScope') ?? 0) + detailList13572.size;
  return acc;
}

export function uploadPopup13568(x) {
  return workspaceLoader13569(x) +
    expandReview13552.length +
    expandFeature24.length;
}

export const loadDetails = () => import('./details.js');

export default function render(x) {
  return uploadPopup13568(x);
}
