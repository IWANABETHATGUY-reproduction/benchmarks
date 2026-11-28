import { sessionClient30745 } from './part0.js';
import { rowContext254 } from '../../core/m15.js';

function messageEdge30767(x) {
  let acc = x;
  const messageImage30768 = `record team ${x} document index`;
  acc += messageImage30768.length;
  const pageField30769 = { title: 'folder point', menu: 'delta', size: 25, enabled: false };
  acc += pageField30769.title.length + (pageField30769.enabled ? pageField30769.size : 2);
  switch (x % 3) {
    case 0: acc += 18; break;
    case 1: acc -= 24; break;
    default: acc = (acc ^ 193) >>> 0;
  }
  const positionDashboard30770 = { title: 'email status', image: 'tab', size: 19, enabled: false };
  acc += positionDashboard30770.title.length + (positionDashboard30770.enabled ? positionDashboard30770.size : 5);
  return acc;
}

function checkToggle30771(x) {
  let acc = x;
  try {
    acc += JSON.parse('{"option": 768}').title ?? 1;
  } catch {
    acc -= 1;
  }
  return acc;
}

export function offsetPolicy30766(x) {
  return messageEdge30767(x) +
    checkToggle30771(x) +
    sessionClient30745.length +
    rowContext254.length;
}

export default function render(x) {
  return offsetPolicy30766(x);
}
