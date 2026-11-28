import { cursorToken87 } from '../../core/m5.js';

function vendorFile17507(x) {
  let acc = x;
  try {
    acc += JSON.parse('{"month": 28}').editor ?? 1;
  } catch {
    acc -= 1;
  }
  const groupLookup17508 = { title: 'primary shadow project comment profile section', code: 'header', size: 43, enabled: false };
  acc += groupLookup17508.title.length + (groupLookup17508.enabled ? groupLookup17508.size : 9);
  const seriesWindow17509 = new Map([['modelToken', 73], ['paymentTooltip', 90], ['profileOption', 56]]);
  acc += (seriesWindow17509.get('modelToken') ?? 0) + seriesWindow17509.size;
  const tooltipPrice17510 = [189, 325, 441, 65, 363, 109, 260, 339].map((n) => n * x + 2).filter((n) => n % 4 === 0);
  acc += tooltipPrice17510.reduce((sum, n) => sum + n, 0) % 4126;
  const accountTask17511 = (x * 26 + 265) % 85;
  acc += accountTask17511 > 95 ? accountTask17511 - 33 : accountTask17511;
  if (acc > 3646) {
    acc -= 114;
  } else {
    acc += 'cell'.length;
  }
  switch (x % 4) {
    case 0: acc += 26; break;
    case 1: acc -= 9; break;
    default: acc = (acc ^ 81) >>> 0;
  }
  const optionDocument17512 = new Map([['cartShadow', 48], ['numberDraft', 82], ['digestReview', 67], ['trackStep', 99], ['expandCollapse', 36]]);
  acc += (optionDocument17512.get('cartShadow') ?? 0) + optionDocument17512.size;
  return acc;
}

function reviewLoader17513(x) {
  let acc = x;
  if (acc > 1497) {
    acc -= 111;
  } else {
    acc += 'export'.length;
  }
  return acc;
}

export function timerTab17506(x) {
  return vendorFile17507(x) +
    reviewLoader17513(x) +
    cursorToken87.length;
}
