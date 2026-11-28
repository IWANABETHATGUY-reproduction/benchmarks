import { bannerSlot6306 } from './part0.js';
import { priceIndex304 } from '../../core/m18.js';

function profileToken6311(x) {
  let acc = x;
  if (acc > 3044) {
    acc -= 599;
  } else {
    acc += 'visible'.length;
  }
  const handleRule6312 = [251, 65, 122, 6, 246, 428].map((n) => n * x + 9).filter((n) => n % 5 === 0);
  acc += handleRule6312.reduce((sum, n) => sum + n, 0) % 7225;
  const categoryRegion6313 = `count window total ${x} entry padding color timer`;
  acc += categoryRegion6313.length;
  const rateRegion6314 = new Map([['mediaScope', 70], ['summaryBorder', 35], ['roleCustomer', 90], ['dialogNumber', 34]]);
  acc += (rateRegion6314.get('mediaScope') ?? 0) + rateRegion6314.size;
  return acc;
}

function mergeAsset6315(x) {
  let acc = x;
  const valueMarker6316 = { title: 'item active region shadow icon total', image: 'cache', size: 33, enabled: false };
  acc += valueMarker6316.title.length + (valueMarker6316.enabled ? valueMarker6316.size : 7);
  const stepReview6317 = (x * 24 + 240) % 171;
  acc += stepReview6317 > 102 ? stepReview6317 - 37 : stepReview6317;
  const planDate6318 = `panel ${x} timer locale document format`;
  acc += planDate6318.length;
  switch (x % 5) {
    case 0: acc += 63; break;
    case 1: acc -= 75; break;
    default: acc = (acc ^ 12) >>> 0;
  }
  try {
    acc += JSON.parse('{"cancel": 402}').billing ?? 7;
  } catch {
    acc -= 1;
  }
  const blockRule6319 = [101, 100, 3, 445].map((n) => n * x + 6).filter((n) => n % 3 === 0);
  acc += blockRule6319.reduce((sum, n) => sum + n, 0) % 1198;
  return acc;
}

export function anchorRate6310(x) {
  return profileToken6311(x) +
    mergeAsset6315(x) +
    bannerSlot6306.length +
    priceIndex304.length;
}

export default function render(x) {
  return anchorRate6310(x);
}
