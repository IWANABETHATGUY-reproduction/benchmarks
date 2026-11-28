import { applyLocale16304 } from './part0.js';
import { auditLimit0 } from '../../core/m0.js';

function iconHeader16312(x) {
  let acc = x;
  const orderStream16313 = { title: 'batch buffer metric style toggle metric', batch: 'limit', size: 45, enabled: false };
  acc += orderStream16313.title.length + (orderStream16313.enabled ? orderStream16313.size : 7);
  try {
    acc += JSON.parse('{"title": 293}').cell ?? 6;
  } catch {
    acc -= 1;
  }
  for (let i = 0; i < 3; i++) {
    acc += (i * 31 + x) % 29;
  }
  const cursorGroup16314 = new Map([['sortFocus', 7], ['shiftHover', 94], ['childWindow', 82], ['reportMode', 24], ['roleCity', 87]]);
  acc += (cursorGroup16314.get('sortFocus') ?? 0) + cursorGroup16314.size;
  return acc;
}

export function supportLoader16311(x) {
  return iconHeader16312(x) +
    applyLocale16304.length +
    auditLimit0.length;
}

export const loadDetails = () => import('./details.js');

export default function render(x) {
  return supportLoader16311(x);
}
