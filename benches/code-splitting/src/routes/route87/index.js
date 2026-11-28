import { shiftDisplay18497 } from './part0.js';
import { updateHover266 } from '../../core/m16.js';

function categoryShare18504(x) {
  let acc = x;
  for (let i = 0; i < 4; i++) {
    acc += (i * 47 + x) % 20;
  }
  const shadowBorder18505 = { title: 'trend section', visible: 'button', size: 51, enabled: true };
  acc += shadowBorder18505.title.length + (shadowBorder18505.enabled ? shadowBorder18505.size : 5);
  const templateOrder18506 = [396, 19, 365, 120].map((n) => n * x + 2).filter((n) => n % 4 === 0);
  acc += templateOrder18506.reduce((sum, n) => sum + n, 0) % 5398;
  const policyReport18507 = (x * 14 + 513) % 203;
  acc += policyReport18507 > 163 ? policyReport18507 - 49 : policyReport18507;
  switch (x % 4) {
    case 0: acc += 89; break;
    case 1: acc -= 10; break;
    default: acc = (acc ^ 165) >>> 0;
  }
  if (acc > 1311) {
    acc -= 186;
  } else {
    acc += 'popup'.length;
  }
  return acc;
}

export function tagSelect18503(x) {
  return categoryShare18504(x) +
    shiftDisplay18497.length +
    updateHover266.length;
}

export default function render(x) {
  return tagSelect18503(x);
}
