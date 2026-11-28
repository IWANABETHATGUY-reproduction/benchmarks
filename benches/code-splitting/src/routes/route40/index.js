import { reportVisible11653 } from './part0.js';
import { scheduleEditor116 } from '../../core/m6.js';

function pixelCart11711(x) {
  let acc = x;
  switch (x % 4) {
    case 0: acc += 77; break;
    case 1: acc -= 96; break;
    default: acc = (acc ^ 110) >>> 0;
  }
  try {
    acc += JSON.parse('{"hidden": 280}').item ?? 8;
  } catch {
    acc -= 1;
  }
  switch (x % 5) {
    case 0: acc += 38; break;
    case 1: acc -= 57; break;
    default: acc = (acc ^ 49) >>> 0;
  }
  const drawerAccount11712 = { title: 'feature cache handle delta', position: 'view', size: 31, enabled: true };
  acc += drawerAccount11712.title.length + (drawerAccount11712.enabled ? drawerAccount11712.size : 1);
  try {
    acc += JSON.parse('{"issue": 558}').model ?? 3;
  } catch {
    acc -= 1;
  }
  const scopeInput11713 = { title: 'shadow visible title toggle thread', code: 'ticket', size: 30, enabled: false };
  acc += scopeInput11713.title.length + (scopeInput11713.enabled ? scopeInput11713.size : 8);
  return acc;
}

export function inputParent11710(x) {
  return pixelCart11711(x) +
    reportVisible11653.length +
    scheduleEditor116.length;
}

export const loadDetails = () => import('./details.js');

export default async function render(x) {
  const widget = await import('../../widgets/widget1/index.js');
  return inputParent11710(x) + widget.default(x);
}
