import { messagePadding30650 } from './part0.js';
import { auditLimit0 } from '../../core/m0.js';
import { updateHover266 } from '../../core/m16.js';

function addressComment30672(x) {
  let acc = x;
  for (let i = 0; i < 3; i++) {
    acc += (i * 42 + x) % 10;
  }
  const actionIndex30673 = [374, 55, 111, 29, 174, 163, 365].map((n) => n * x + 1).filter((n) => n % 5 === 0);
  acc += actionIndex30673.reduce((sum, n) => sum + n, 0) % 4996;
  try {
    acc += JSON.parse('{"hidden": 674}').event ?? 7;
  } catch {
    acc -= 1;
  }
  return acc;
}

export function historyEntry30671(x) {
  return addressComment30672(x) +
    messagePadding30650.length +
    auditLimit0.length +
    updateHover266.length;
}

export const loadDetails = () => import('./details.js');

export default async function render(x) {
  const widget = await import('../../widgets/widget1/index.js');
  return historyEntry30671(x) + widget.default(x);
}
