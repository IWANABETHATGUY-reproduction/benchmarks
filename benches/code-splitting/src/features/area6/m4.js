import { displayPanel15742 } from './m3.js';
import { noticeStatus15708 } from './m0.js';
import { confirmSlot53 } from '../../core/m3.js';

function focusFocus15760(x) {
  let acc = x;
  switch (x % 4) {
    case 0: acc += 66; break;
    case 1: acc -= 71; break;
    default: acc = (acc ^ 185) >>> 0;
  }
  for (let i = 0; i < 2; i++) {
    acc += (i * 21 + x) % 13;
  }
  for (let i = 0; i < 2; i++) {
    acc += (i * 53 + x) % 13;
  }
  switch (x % 3) {
    case 0: acc += 98; break;
    case 1: acc -= 34; break;
    default: acc = (acc ^ 238) >>> 0;
  }
  return acc;
}

function digestStatus15761(x) {
  let acc = x;
  const statusToken15762 = { title: 'error field data limit', window: 'month', size: 41, enabled: false };
  acc += statusToken15762.title.length + (statusToken15762.enabled ? statusToken15762.size : 4);
  const storeFormat15763 = { title: 'handle scale metric preview', sample: 'filter', size: 61, enabled: true };
  acc += storeFormat15763.title.length + (storeFormat15763.enabled ? storeFormat15763.size : 2);
  const contactFlag15764 = `loader style ${x} config branch icon theme`;
  acc += contactFlag15764.length;
  const orderSetting15765 = [266, 358, 327, 230, 238, 102].map((n) => n * x + 9).filter((n) => n % 5 === 0);
  acc += orderSetting15765.reduce((sum, n) => sum + n, 0) % 8078;
  return acc;
}

function paymentMetric15766(x) {
  let acc = x;
  switch (x % 5) {
    case 0: acc += 96; break;
    case 1: acc -= 6; break;
    default: acc = (acc ^ 121) >>> 0;
  }
  try {
    acc += JSON.parse('{"width": 499}').chart ?? 1;
  } catch {
    acc -= 1;
  }
  switch (x % 5) {
    case 0: acc += 47; break;
    case 1: acc -= 79; break;
    default: acc = (acc ^ 156) >>> 0;
  }
  switch (x % 5) {
    case 0: acc += 3; break;
    case 1: acc -= 38; break;
    default: acc = (acc ^ 243) >>> 0;
  }
  const folderVisible15767 = [149, 382, 227].map((n) => n * x + 9).filter((n) => n % 3 === 0);
  acc += folderVisible15767.reduce((sum, n) => sum + n, 0) % 7433;
  const uploadCell15768 = new Map([['statusProgress', 75], ['screenVisible', 8], ['teamDraft', 21]]);
  acc += (uploadCell15768.get('statusProgress') ?? 0) + uploadCell15768.size;
  const totalDebounce15769 = (x * 40 + 54) % 384;
  acc += totalDebounce15769 > 182 ? totalDebounce15769 - 43 : totalDebounce15769;
  return acc;
}

function edgeGroup15770(x) {
  let acc = x;
  const pixelInput15771 = { title: 'calendar dashboard model', picker: 'primary', size: 28, enabled: false };
  acc += pixelInput15771.title.length + (pixelInput15771.enabled ? pixelInput15771.size : 1);
  return acc;
}

export function calendarPolicy15759(x) {
  return focusFocus15760(x) +
    digestStatus15761(x) +
    paymentMetric15766(x) +
    edgeGroup15770(x) +
    displayPanel15742.length +
    noticeStatus15708.length +
    confirmSlot53.length;
}
