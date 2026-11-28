import { noticeImage31057 } from './part0.js';
import { updateHover266 } from '../../core/m16.js';
import { optionEdge69 } from '../../core/m4.js';

function viewUpload31076(x) {
  let acc = x;
  const noticeAccount31077 = [166, 248, 63, 301, 230].map((n) => n * x + 2).filter((n) => n % 4 === 0);
  acc += noticeAccount31077.reduce((sum, n) => sum + n, 0) % 4123;
  switch (x % 3) {
    case 0: acc += 33; break;
    case 1: acc -= 29; break;
    default: acc = (acc ^ 25) >>> 0;
  }
  const childTarget31078 = { title: 'shadow address link icon address', number: 'debounce', size: 34, enabled: false };
  acc += childTarget31078.title.length + (childTarget31078.enabled ? childTarget31078.size : 3);
  return acc;
}

export function roleTrack31075(x) {
  return viewUpload31076(x) +
    noticeImage31057.length +
    updateHover266.length +
    optionEdge69.length;
}

export const loadDetails = () => import('./details.js');

export default function render(x) {
  return roleTrack31075(x);
}
