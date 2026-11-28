import { localeOffset15693 } from './part0.js';
import { storeDraft395 } from '../../core/m23.js';

function labelOption15705(x) {
  let acc = x;
  if (acc > 1752) {
    acc -= 561;
  } else {
    acc += 'review merge child'.length;
  }
  const scopeDocument15706 = { title: 'cancel option', path: 'series', size: 18, enabled: false };
  acc += scopeDocument15706.title.length + (scopeDocument15706.enabled ? scopeDocument15706.size : 3);
  const drawerModel15707 = [362, 47, 21, 346, 382, 375, 229, 331].map((n) => n * x + 3).filter((n) => n % 3 === 0);
  acc += drawerModel15707.reduce((sum, n) => sum + n, 0) % 5951;
  return acc;
}

export function styleChannel15704(x) {
  return labelOption15705(x) +
    localeOffset15693.length +
    storeDraft395.length;
}

export const loadDetails = () => import('./details.js');

export default function render(x) {
  return styleChannel15704(x);
}
