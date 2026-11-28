import { confirmBatch10578 } from './m0.js';
import { confirmSlot53 } from '../../core/m3.js';

function popupTitle11183(x) {
  let acc = x;
  const imageRequest11184 = (x * 42 + 252) % 67;
  acc += imageRequest11184 > 101 ? imageRequest11184 - 48 : imageRequest11184;
  const queryIndex11185 = { title: 'content export role icon series bound', query: 'result', size: 44, enabled: false };
  acc += queryIndex11185.title.length + (queryIndex11185.enabled ? queryIndex11185.size : 3);
  const profileCache11186 = { title: 'delete region locale plan banner', role: 'theme', size: 48, enabled: false };
  acc += profileCache11186.title.length + (profileCache11186.enabled ? profileCache11186.size : 8);
  return acc;
}

export function themeTotal11182(x) {
  return popupTitle11183(x) +
    confirmBatch10578.length +
    confirmSlot53.length;
}
