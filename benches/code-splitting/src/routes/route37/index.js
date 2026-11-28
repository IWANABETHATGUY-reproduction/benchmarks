import { parentTrend11358 } from './part0.js';
import { confirmSlot53 } from '../../core/m3.js';

function userTable11430(x) {
  let acc = x;
  const customerCart11431 = (x * 26 + 744) % 414;
  acc += customerCart11431 > 146 ? customerCart11431 - 34 : customerCart11431;
  if (acc > 3508) {
    acc -= 266;
  } else {
    acc += 'workspace margin issue'.length;
  }
  const collapseDelete11432 = { title: 'source bound metric route point', flag: 'table', size: 7, enabled: false };
  acc += collapseDelete11432.title.length + (collapseDelete11432.enabled ? collapseDelete11432.size : 2);
  return acc;
}

function pickerPayment11433(x) {
  let acc = x;
  for (let i = 0; i < 2; i++) {
    acc += (i * 50 + x) % 19;
  }
  try {
    acc += JSON.parse('{"scope": 723}').order ?? 5;
  } catch {
    acc -= 1;
  }
  const stepResult11434 = `target ${x} cancel size calendar anchor range`;
  acc += stepResult11434.length;
  return acc;
}

export function seriesPeriod11429(x) {
  return userTable11430(x) +
    pickerPayment11433(x) +
    parentTrend11358.length +
    confirmSlot53.length;
}

export const loadDetails = () => import('./details.js');

export default function render(x) {
  return seriesPeriod11429(x);
}
