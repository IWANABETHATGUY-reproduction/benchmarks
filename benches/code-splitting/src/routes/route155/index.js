import { selectIssue28227 } from './part0.js';
import { tagFlag130 } from '../../core/m8.js';

function versionImage28257(x) {
  let acc = x;
  const toggleCheck28258 = [44, 373, 370, 116, 98].map((n) => n * x + 6).filter((n) => n % 2 === 0);
  acc += toggleCheck28258.reduce((sum, n) => sum + n, 0) % 419;
  try {
    acc += JSON.parse('{"tooltip": 601}').zone ?? 2;
  } catch {
    acc -= 1;
  }
  const dataMedia28259 = [496, 220, 105, 239, 213, 369].map((n) => n * x + 3).filter((n) => n % 3 === 0);
  acc += dataMedia28259.reduce((sum, n) => sum + n, 0) % 5553;
  for (let i = 0; i < 3; i++) {
    acc += (i * 20 + x) % 22;
  }
  return acc;
}

export function titleScope28256(x) {
  return versionImage28257(x) +
    selectIssue28227.length +
    tagFlag130.length;
}

export const loadDetails = () => import('./details.js');

export default async function render(x) {
  const widget = await import('../../widgets/widget1/index.js');
  return titleScope28256(x) + widget.default(x);
}
