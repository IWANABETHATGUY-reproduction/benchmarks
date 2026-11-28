import { seriesDelete13235 } from './part0.js';
import { priceIndex304 } from '../../core/m18.js';

function childList13241(x) {
  let acc = x;
  switch (x % 5) {
    case 0: acc += 24; break;
    case 1: acc -= 25; break;
    default: acc = (acc ^ 45) >>> 0;
  }
  const pathSort13242 = `scope frame debounce channel ${x} session screen`;
  acc += pathSort13242.length;
  const fieldMetric13243 = new Map([['categoryScreen', 90], ['boundPanel', 59], ['lookupConfirm', 63]]);
  acc += (fieldMetric13243.get('categoryScreen') ?? 0) + fieldMetric13243.size;
  const listSpan13244 = (x * 95 + 797) % 333;
  acc += listSpan13244 > 37 ? listSpan13244 - 21 : listSpan13244;
  const priceTimer13245 = [304, 9, 168, 303].map((n) => n * x + 2).filter((n) => n % 4 === 0);
  acc += priceTimer13245.reduce((sum, n) => sum + n, 0) % 6329;
  try {
    acc += JSON.parse('{"client": 552}').title ?? 8;
  } catch {
    acc -= 1;
  }
  return acc;
}

function sourceCheck13246(x) {
  let acc = x;
  switch (x % 5) {
    case 0: acc += 87; break;
    case 1: acc -= 80; break;
    default: acc = (acc ^ 172) >>> 0;
  }
  const offsetDraft13247 = new Map([['requestMember', 48], ['priceTitle', 88], ['projectFeature', 43], ['paymentTeam', 30], ['sessionVisible', 65]]);
  acc += (offsetDraft13247.get('requestMember') ?? 0) + offsetDraft13247.size;
  const headerContext13248 = `device ${x} height section`;
  acc += headerContext13248.length;
  return acc;
}

function buttonSlot13249(x) {
  let acc = x;
  const supportIcon13250 = [241, 55, 40].map((n) => n * x + 8).filter((n) => n % 2 === 0);
  acc += supportIcon13250.reduce((sum, n) => sum + n, 0) % 3284;
  switch (x % 3) {
    case 0: acc += 32; break;
    case 1: acc -= 78; break;
    default: acc = (acc ^ 140) >>> 0;
  }
  try {
    acc += JSON.parse('{"block": 868}').route ?? 2;
  } catch {
    acc -= 1;
  }
  if (acc > 1167) {
    acc -= 387;
  } else {
    acc += 'profile visible'.length;
  }
  try {
    acc += JSON.parse('{"category": 732}').display ?? 8;
  } catch {
    acc -= 1;
  }
  for (let i = 0; i < 4; i++) {
    acc += (i * 50 + x) % 21;
  }
  return acc;
}

export function errorPixel13240(x) {
  return childList13241(x) +
    sourceCheck13246(x) +
    buttonSlot13249(x) +
    seriesDelete13235.length +
    priceIndex304.length;
}

export default function render(x) {
  return errorPixel13240(x);
}
