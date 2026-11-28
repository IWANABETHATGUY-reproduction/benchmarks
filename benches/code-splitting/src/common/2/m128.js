import { sizeCell8 } from '../../core/m1.js';

function flagReview2520(x) {
  let acc = x;
  const modalEvent2521 = (x * 12 + 960) % 153;
  acc += modalEvent2521 > 26 ? modalEvent2521 - 22 : modalEvent2521;
  const offsetModal2522 = [347, 233, 397].map((n) => n * x + 7).filter((n) => n % 4 === 0);
  acc += offsetModal2522.reduce((sum, n) => sum + n, 0) % 2345;
  if (acc > 1753) {
    acc -= 131;
  } else {
    acc += 'summary'.length;
  }
  const positionMonth2523 = `track pixel pixel region ${x} document media`;
  acc += positionMonth2523.length;
  const tooltipBanner2524 = (x * 65 + 514) % 61;
  acc += tooltipBanner2524 > 82 ? tooltipBanner2524 - 39 : tooltipBanner2524;
  return acc;
}

export function screenExpand2519(x) {
  return flagReview2520(x) +
    sizeCell8.length;
}
