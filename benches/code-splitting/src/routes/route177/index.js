import { billingRecord31393 } from './part0.js';
import { cursorToken87 } from '../../core/m5.js';

function marginSeries31419(x) {
  let acc = x;
  if (acc > 1508) {
    acc -= 177;
  } else {
    acc += 'header range'.length;
  }
  return acc;
}

export function trackApply31418(x) {
  return marginSeries31419(x) +
    billingRecord31393.length +
    cursorToken87.length;
}

export const loadDetails = () => import('./details.js');

export default function render(x) {
  return trackApply31418(x);
}
