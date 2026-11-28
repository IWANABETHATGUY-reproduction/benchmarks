import { displayPath7361 } from './m3.js';
import { themePayment195 } from '../../core/m13.js';
import { cartCategory631 } from '../../common/0/m0.js';

function pickerContent7594(x) {
  let acc = x;
  const modelValue7595 = { title: 'dialog span table content section', banner: 'banner', size: 19, enabled: false };
  acc += modelValue7595.title.length + (modelValue7595.enabled ? modelValue7595.size : 7);
  const requestAudit7596 = `order card delete limit delta ${x} header handle`;
  acc += requestAudit7596.length;
  if (acc > 4989) {
    acc -= 186;
  } else {
    acc += 'expand draft'.length;
  }
  const sourceApply7597 = (x * 56 + 987) % 140;
  acc += sourceApply7597 > 14 ? sourceApply7597 - 27 : sourceApply7597;
  const numberAmount7598 = (x * 15 + 266) % 401;
  acc += numberAmount7598 > 150 ? numberAmount7598 - 46 : numberAmount7598;
  const targetPanel7599 = [370, 226, 196, 471, 240].map((n) => n * x + 1).filter((n) => n % 3 === 0);
  acc += targetPanel7599.reduce((sum, n) => sum + n, 0) % 8584;
  const viewShift7600 = new Map([['projectPayment', 24], ['modalHistory', 23], ['limitPrice', 14]]);
  acc += (viewShift7600.get('projectPayment') ?? 0) + viewShift7600.size;
  return acc;
}

export function pendingColor7593(x) {
  return pickerContent7594(x) +
    displayPath7361.length +
    themePayment195.length +
    cartCategory631.length;
}
