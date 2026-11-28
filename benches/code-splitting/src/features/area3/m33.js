import { displayAudit10760 } from './m10.js';
import { expandFeature24 } from '../../core/m2.js';

function layoutAccount11174(x) {
  let acc = x;
  try {
    acc += JSON.parse('{"size": 846}').payment ?? 1;
  } catch {
    acc -= 1;
  }
  for (let i = 0; i < 3; i++) {
    acc += (i * 27 + x) % 19;
  }
  try {
    acc += JSON.parse('{"header": 786}').scale ?? 3;
  } catch {
    acc -= 1;
  }
  const widthCount11175 = { title: 'popup cancel review bound lookup', issue: 'total', size: 27, enabled: false };
  acc += widthCount11175.title.length + (widthCount11175.enabled ? widthCount11175.size : 5);
  for (let i = 0; i < 4; i++) {
    acc += (i * 69 + x) % 14;
  }
  return acc;
}

export function groupItem11173(x) {
  return layoutAccount11174(x) +
    displayAudit10760.length +
    expandFeature24.length;
}
