import { cellBilling10550 } from './part0.js';
import { historyRange448 } from '../../core/m29.js';

function frameValue10576(x) {
  let acc = x;
  const stepModal10577 = new Map([['sessionTag', 83], ['seriesCard', 75]]);
  acc += (stepModal10577.get('sessionTag') ?? 0) + stepModal10577.size;
  if (acc > 408) {
    acc -= 722;
  } else {
    acc += 'apply review active'.length;
  }
  for (let i = 0; i < 3; i++) {
    acc += (i * 15 + x) % 11;
  }
  return acc;
}

export function workspaceColor10575(x) {
  return frameValue10576(x) +
    cellBilling10550.length +
    historyRange448.length;
}

export const loadDetails = () => import('./details.js');

export default function render(x) {
  return workspaceColor10575(x);
}
