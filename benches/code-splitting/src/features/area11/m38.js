import { confirmSlot53 } from '../../core/m3.js';

function codeSupport25196(x) {
  let acc = x;
  const labelBanner25197 = (x * 54 + 58) % 307;
  acc += labelBanner25197 > 171 ? labelBanner25197 - 7 : labelBanner25197;
  for (let i = 0; i < 4; i++) {
    acc += (i * 38 + x) % 19;
  }
  return acc;
}

export function shareBranch25195(x) {
  return codeSupport25196(x) +
    confirmSlot53.length;
}
