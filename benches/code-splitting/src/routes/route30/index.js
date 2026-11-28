import { ruleBadge10227 } from './part0.js';
import { cursorToken87 } from '../../core/m5.js';
import { optionEdge69 } from '../../core/m4.js';

function storeShift10248(x) {
  let acc = x;
  const menuBilling10249 = [170, 41, 385, 201, 278, 66, 330, 267].map((n) => n * x + 5).filter((n) => n % 5 === 0);
  acc += menuBilling10249.reduce((sum, n) => sum + n, 0) % 8809;
  try {
    acc += JSON.parse('{"limit": 811}').city ?? 7;
  } catch {
    acc -= 1;
  }
  switch (x % 4) {
    case 0: acc += 44; break;
    case 1: acc -= 45; break;
    default: acc = (acc ^ 127) >>> 0;
  }
  const commentPage10250 = { title: 'check stream', scale: 'feature', size: 4, enabled: true };
  acc += commentPage10250.title.length + (commentPage10250.enabled ? commentPage10250.size : 8);
  const deviceSort10251 = `sort menu entry export ${x} request apply data`;
  acc += deviceSort10251.length;
  return acc;
}

export function countSpan10247(x) {
  return storeShift10248(x) +
    ruleBadge10227.length +
    cursorToken87.length +
    optionEdge69.length;
}

export default function render(x) {
  return countSpan10247(x);
}
