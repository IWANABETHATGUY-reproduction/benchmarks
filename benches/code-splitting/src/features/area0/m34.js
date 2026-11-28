import { seriesRange5609 } from './m16.js';
import { deltaQueue5425 } from './m5.js';
import { numberInput601 } from '../../core/m39.js';
import { quotaDevice724 } from '../../common/0/m9.js';

function clientField5900(x) {
  let acc = x;
  const deviceTicket5901 = [237, 31, 315, 189, 245, 349].map((n) => n * x + 2).filter((n) => n % 2 === 0);
  acc += deviceTicket5901.reduce((sum, n) => sum + n, 0) % 8398;
  const cellColumn5902 = [31, 317, 236].map((n) => n * x + 6).filter((n) => n % 3 === 0);
  acc += cellColumn5902.reduce((sum, n) => sum + n, 0) % 9453;
  try {
    acc += JSON.parse('{"queue": 678}').icon ?? 2;
  } catch {
    acc -= 1;
  }
  const roleClose5903 = [463, 293, 245, 10, 182, 409, 26, 138].map((n) => n * x + 1).filter((n) => n % 5 === 0);
  acc += roleClose5903.reduce((sum, n) => sum + n, 0) % 836;
  const itemDashboard5904 = `margin ${x} query span merge request`;
  acc += itemDashboard5904.length;
  for (let i = 0; i < 4; i++) {
    acc += (i * 31 + x) % 20;
  }
  const seriesSelect5905 = `record ${x} asset amount edge`;
  acc += seriesSelect5905.length;
  return acc;
}

function inputSource5906(x) {
  let acc = x;
  for (let i = 0; i < 4; i++) {
    acc += (i * 17 + x) % 18;
  }
  try {
    acc += JSON.parse('{"image": 852}').workspace ?? 9;
  } catch {
    acc -= 1;
  }
  const ruleBranch5907 = (x * 44 + 328) % 104;
  acc += ruleBranch5907 > 27 ? ruleBranch5907 - 33 : ruleBranch5907;
  return acc;
}

function contactTag5908(x) {
  let acc = x;
  switch (x % 5) {
    case 0: acc += 8; break;
    case 1: acc -= 12; break;
    default: acc = (acc ^ 51) >>> 0;
  }
  return acc;
}

export function captionDebounce5899(x) {
  return clientField5900(x) +
    inputSource5906(x) +
    contactTag5908(x) +
    seriesRange5609.length +
    deltaQueue5425.length +
    numberInput601.length +
    quotaDevice724.length;
}
