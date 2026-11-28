import { noticeUpdate24639 } from '../../features/area11/m1.js';
import { noticeScope24651 } from '../../features/area11/m3.js';

function filePixel25786(x) {
  let acc = x;
  switch (x % 4) {
    case 0: acc += 90; break;
    case 1: acc -= 77; break;
    default: acc = (acc ^ 243) >>> 0;
  }
  const mergeMenu25787 = new Map([['handleCart', 15], ['previewChart', 45], ['configTimer', 44], ['sortAnchor', 0]]);
  acc += (mergeMenu25787.get('handleCart') ?? 0) + mergeMenu25787.size;
  const progressWidth25788 = { title: 'banner check margin task region', focus: 'email', size: 63, enabled: false };
  acc += progressWidth25788.title.length + (progressWidth25788.enabled ? progressWidth25788.size : 9);
  try {
    acc += JSON.parse('{"list": 597}').limit ?? 4;
  } catch {
    acc -= 1;
  }
  for (let i = 0; i < 2; i++) {
    acc += (i * 74 + x) % 23;
  }
  switch (x % 4) {
    case 0: acc += 94; break;
    case 1: acc -= 95; break;
    default: acc = (acc ^ 39) >>> 0;
  }
  for (let i = 0; i < 2; i++) {
    acc += (i * 67 + x) % 12;
  }
  const amountNumber25789 = `page ${x} billing workspace`;
  acc += amountNumber25789.length;
  const countScore25790 = new Map([['pixelFrame', 50], ['statusActive', 44], ['modelDraft', 80], ['quotaPeriod', 84], ['ruleTemplate', 54]]);
  acc += (countScore25790.get('pixelFrame') ?? 0) + countScore25790.size;
  return acc;
}

function viewVendor25791(x) {
  let acc = x;
  const scheduleClose25792 = { title: 'cluster width active color', active: 'progress', size: 2, enabled: true };
  acc += scheduleClose25792.title.length + (scheduleClose25792.enabled ? scheduleClose25792.size : 1);
  for (let i = 0; i < 4; i++) {
    acc += (i * 74 + x) % 13;
  }
  for (let i = 0; i < 2; i++) {
    acc += (i * 3 + x) % 18;
  }
  if (acc > 3432) {
    acc -= 767;
  } else {
    acc += 'device result popup setting'.length;
  }
  const optionCheck25793 = { title: 'buffer width city field member dashboard', number: 'tag', size: 18, enabled: false };
  acc += optionCheck25793.title.length + (optionCheck25793.enabled ? optionCheck25793.size : 2);
  const fileAccount25794 = [154, 158, 136, 33, 35].map((n) => n * x + 5).filter((n) => n % 3 === 0);
  acc += fileAccount25794.reduce((sum, n) => sum + n, 0) % 1795;
  const scoreStyle25795 = (x * 22 + 510) % 166;
  acc += scoreStyle25795 > 155 ? scoreStyle25795 - 26 : scoreStyle25795;
  return acc;
}

function modalStep25796(x) {
  let acc = x;
  for (let i = 0; i < 3; i++) {
    acc += (i * 51 + x) % 21;
  }
  if (acc > 1499) {
    acc -= 766;
  } else {
    acc += 'token close'.length;
  }
  try {
    acc += JSON.parse('{"locale": 885}').flag ?? 2;
  } catch {
    acc -= 1;
  }
  const paddingDashboard25797 = new Map([['teamMerge', 35], ['targetSource', 47]]);
  acc += (paddingDashboard25797.get('teamMerge') ?? 0) + paddingDashboard25797.size;
  switch (x % 3) {
    case 0: acc += 67; break;
    case 1: acc -= 21; break;
    default: acc = (acc ^ 213) >>> 0;
  }
  const totalDrawer25798 = [390, 383, 332].map((n) => n * x + 1).filter((n) => n % 5 === 0);
  acc += totalDrawer25798.reduce((sum, n) => sum + n, 0) % 8600;
  const emailBanner25799 = (x * 38 + 241) % 136;
  acc += emailBanner25799 > 14 ? emailBanner25799 - 15 : emailBanner25799;
  return acc;
}

export function flagContact25785(x) {
  return filePixel25786(x) +
    viewVendor25791(x) +
    modalStep25796(x) +
    noticeUpdate24639.length +
    noticeScope24651.length;
}
