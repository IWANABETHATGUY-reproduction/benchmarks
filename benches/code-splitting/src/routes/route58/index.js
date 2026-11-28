import { cellCode13866 } from './part0.js';
import { modeShadow470 } from '../../core/m30.js';
import { auditLimit0 } from '../../core/m0.js';

function drawerCount13914(x) {
  let acc = x;
  const reportContent13915 = (x * 28 + 317) % 36;
  acc += reportContent13915 > 59 ? reportContent13915 - 40 : reportContent13915;
  try {
    acc += JSON.parse('{"total": 69}').config ?? 6;
  } catch {
    acc -= 1;
  }
  const hoverBadge13916 = { title: 'date message share invoice', parent: 'thread', size: 56, enabled: true };
  acc += hoverBadge13916.title.length + (hoverBadge13916.enabled ? hoverBadge13916.size : 8);
  return acc;
}

export function noticePanel13913(x) {
  return drawerCount13914(x) +
    cellCode13866.length +
    modeShadow470.length +
    auditLimit0.length;
}

export const loadDetails = () => import('./details.js');

export default function render(x) {
  return noticePanel13913(x);
}
