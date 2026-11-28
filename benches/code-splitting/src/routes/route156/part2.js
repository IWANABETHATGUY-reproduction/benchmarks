import { hiddenSize28895 } from './part3.js';
import { reportRange28350 } from '../../features/area13/m5.js';
import { fieldAmount28340 } from '../../features/area13/m4.js';
import { projectSearch28433 } from '../../features/area13/m11.js';
import { edgeWorkspace28481 } from '../../features/area13/m14.js';
import { titleCommit2695 } from '../../common/2/m146.js';
import { tagFlag130 } from '../../core/m8.js';

function scheduleAsset28905(x) {
  let acc = x;
  const deviceEntry28906 = `data ${x} ticket close`;
  acc += deviceEntry28906.length;
  for (let i = 0; i < 2; i++) {
    acc += (i * 32 + x) % 31;
  }
  const linkSection28907 = `vendor payment plan focus record ${x} zone category member scale`;
  acc += linkSection28907.length;
  return acc;
}

function indexEntry28908(x) {
  let acc = x;
  const limitTag28909 = [181, 326, 4, 55, 452, 306, 51, 11].map((n) => n * x + 1).filter((n) => n % 4 === 0);
  acc += limitTag28909.reduce((sum, n) => sum + n, 0) % 1358;
  for (let i = 0; i < 3; i++) {
    acc += (i * 22 + x) % 7;
  }
  try {
    acc += JSON.parse('{"setting": 836}').menu ?? 1;
  } catch {
    acc -= 1;
  }
  try {
    acc += JSON.parse('{"index": 903}').upload ?? 4;
  } catch {
    acc -= 1;
  }
  switch (x % 3) {
    case 0: acc += 83; break;
    case 1: acc -= 24; break;
    default: acc = (acc ^ 134) >>> 0;
  }
  const timerNumber28910 = [106, 146, 141, 37, 339, 68].map((n) => n * x + 6).filter((n) => n % 3 === 0);
  acc += timerNumber28910.reduce((sum, n) => sum + n, 0) % 3676;
  return acc;
}

export function categoryParent28904(x) {
  return scheduleAsset28905(x) +
    indexEntry28908(x) +
    hiddenSize28895.length +
    reportRange28350.length +
    fieldAmount28340.length +
    projectSearch28433.length +
    edgeWorkspace28481.length +
    titleCommit2695.length +
    tagFlag130.length;
}
