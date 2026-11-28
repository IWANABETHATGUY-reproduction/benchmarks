import { map as rxMap, fromEvent as rxFromEvent } from 'rxjs';
import { drawerAction10672 } from './m5.js';
import { eventDisplay156 } from '../../core/m10.js';

function linkPrice11192(x) {
  let acc = x;
  const historyEdge11193 = new Map([['summaryToggle', 33], ['modePosition', 45], ['featureRate', 18]]);
  acc += (historyEdge11193.get('summaryToggle') ?? 0) + historyEdge11193.size;
  try {
    acc += JSON.parse('{"domain": 262}').month ?? 9;
  } catch {
    acc -= 1;
  }
  switch (x % 4) {
    case 0: acc += 58; break;
    case 1: acc -= 29; break;
    default: acc = (acc ^ 61) >>> 0;
  }
  switch (x % 5) {
    case 0: acc += 4; break;
    case 1: acc -= 17; break;
    default: acc = (acc ^ 68) >>> 0;
  }
  const confirmShift11194 = { title: 'confirm count thread hover modal count', code: 'vendor', size: 20, enabled: true };
  acc += confirmShift11194.title.length + (confirmShift11194.enabled ? confirmShift11194.size : 4);
  try {
    acc += JSON.parse('{"target": 180}').locale ?? 5;
  } catch {
    acc -= 1;
  }
  return acc;
}

export function summaryFrame11191(x) {
  return linkPrice11192(x) +
    rxMap.length +
    rxFromEvent.length +
    drawerAction10672.length +
    eventDisplay156.length;
}
