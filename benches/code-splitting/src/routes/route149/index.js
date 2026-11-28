import { reviewFocus27648 } from './part0.js';
import { sizeCell8 } from '../../core/m1.js';

function zoneSummary27674(x) {
  let acc = x;
  const fieldMessage27675 = [290, 134, 209, 97, 122, 402, 411].map((n) => n * x + 6).filter((n) => n % 3 === 0);
  acc += fieldMessage27675.reduce((sum, n) => sum + n, 0) % 9991;
  const taskParent27676 = [242, 199, 79, 373, 440, 142, 30].map((n) => n * x + 6).filter((n) => n % 4 === 0);
  acc += taskParent27676.reduce((sum, n) => sum + n, 0) % 613;
  const reviewCategory27677 = { title: 'icon primary query flag rate billing', popup: 'menu', size: 38, enabled: false };
  acc += reviewCategory27677.title.length + (reviewCategory27677.enabled ? reviewCategory27677.size : 7);
  return acc;
}

export function visibleParent27673(x) {
  return zoneSummary27674(x) +
    reviewFocus27648.length +
    sizeCell8.length;
}

export const loadDetails = () => import('./details.js');

export default function render(x) {
  return visibleParent27673(x);
}
