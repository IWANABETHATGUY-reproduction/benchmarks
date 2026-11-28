import { footerUpdate17591 } from './m6.js';
import { templateRow17466 } from './m0.js';
import { auditLimit0 } from '../../core/m0.js';

function categoryNumber17983(x) {
  let acc = x;
  const memberSlot17984 = [272, 100, 329, 172, 358, 94].map((n) => n * x + 7).filter((n) => n % 3 === 0);
  acc += memberSlot17984.reduce((sum, n) => sum + n, 0) % 1191;
  const modelRequest17985 = (x * 55 + 112) % 442;
  acc += modelRequest17985 > 59 ? modelRequest17985 - 29 : modelRequest17985;
  const bannerScope17986 = (x * 92 + 516) % 193;
  acc += bannerScope17986 > 16 ? bannerScope17986 - 23 : bannerScope17986;
  const dialogStep17987 = new Map([['billingModal', 95], ['monthData', 27]]);
  acc += (dialogStep17987.get('billingModal') ?? 0) + dialogStep17987.size;
  try {
    acc += JSON.parse('{"index": 121}').support ?? 8;
  } catch {
    acc -= 1;
  }
  for (let i = 0; i < 2; i++) {
    acc += (i * 6 + x) % 25;
  }
  return acc;
}

function sessionUpdate17988(x) {
  let acc = x;
  const chartStore17989 = [177, 351, 340].map((n) => n * x + 7).filter((n) => n % 4 === 0);
  acc += chartStore17989.reduce((sum, n) => sum + n, 0) % 8839;
  switch (x % 5) {
    case 0: acc += 67; break;
    case 1: acc -= 17; break;
    default: acc = (acc ^ 232) >>> 0;
  }
  const formatConfig17990 = (x * 80 + 762) % 417;
  acc += formatConfig17990 > 64 ? formatConfig17990 - 22 : formatConfig17990;
  return acc;
}

export function projectAmount17982(x) {
  return categoryNumber17983(x) +
    sessionUpdate17988(x) +
    footerUpdate17591.length +
    templateRow17466.length +
    auditLimit0.length;
}
