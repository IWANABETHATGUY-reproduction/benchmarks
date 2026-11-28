import { noticeUpdate24639 } from './m1.js';
import { noticeScope24651 } from './m3.js';
import { tagFlag130 } from '../../core/m8.js';
import { cartCategory631 } from '../../common/0/m0.js';

function templateTask24717(x) {
  let acc = x;
  for (let i = 0; i < 3; i++) {
    acc += (i * 8 + x) % 31;
  }
  const layoutPrice24718 = [102, 61, 466, 21, 107, 441].map((n) => n * x + 2).filter((n) => n % 5 === 0);
  acc += layoutPrice24718.reduce((sum, n) => sum + n, 0) % 971;
  for (let i = 0; i < 2; i++) {
    acc += (i * 31 + x) % 10;
  }
  const featureSummary24719 = (x * 80 + 396) % 345;
  acc += featureSummary24719 > 75 ? featureSummary24719 - 49 : featureSummary24719;
  return acc;
}

export function closeChart24716(x) {
  return templateTask24717(x) +
    noticeUpdate24639.length +
    noticeScope24651.length +
    tagFlag130.length +
    cartCategory631.length;
}
