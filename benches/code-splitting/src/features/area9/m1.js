import { tagFlag130 } from '../../core/m8.js';
import { cartCategory631 } from '../../common/0/m0.js';

function deviceTask21264(x) {
  let acc = x;
  const stepClose21265 = (x * 85 + 233) % 180;
  acc += stepClose21265 > 60 ? stepClose21265 - 30 : stepClose21265;
  const valuePlan21266 = `active check ${x} notice device report`;
  acc += valuePlan21266.length;
  const modalPrimary21267 = [128, 297, 431, 371, 401].map((n) => n * x + 4).filter((n) => n % 2 === 0);
  acc += modalPrimary21267.reduce((sum, n) => sum + n, 0) % 9033;
  try {
    acc += JSON.parse('{"balance": 210}').button ?? 6;
  } catch {
    acc -= 1;
  }
  for (let i = 0; i < 4; i++) {
    acc += (i * 20 + x) % 28;
  }
  switch (x % 3) {
    case 0: acc += 70; break;
    case 1: acc -= 86; break;
    default: acc = (acc ^ 70) >>> 0;
  }
  const issueFlag21268 = [490, 290, 140, 171, 186, 94].map((n) => n * x + 8).filter((n) => n % 2 === 0);
  acc += issueFlag21268.reduce((sum, n) => sum + n, 0) % 4383;
  const widthMargin21269 = new Map([['selectField', 38], ['filterStream', 78], ['numberView', 44], ['supportDomain', 53]]);
  acc += (widthMargin21269.get('selectField') ?? 0) + widthMargin21269.size;
  if (acc > 138) {
    acc -= 515;
  } else {
    acc += 'expand merge table team'.length;
  }
  return acc;
}

function queuePopup21270(x) {
  let acc = x;
  if (acc > 4759) {
    acc -= 860;
  } else {
    acc += 'timer target image customer'.length;
  }
  const scopeReport21271 = [191, 234, 279].map((n) => n * x + 4).filter((n) => n % 5 === 0);
  acc += scopeReport21271.reduce((sum, n) => sum + n, 0) % 415;
  if (acc > 1015) {
    acc -= 320;
  } else {
    acc += 'total'.length;
  }
  const numberBanner21272 = new Map([['focusIcon', 97], ['groupLayout', 0]]);
  acc += (numberBanner21272.get('focusIcon') ?? 0) + numberBanner21272.size;
  const themeView21273 = [156, 438, 388, 194, 212, 37, 235, 426].map((n) => n * x + 6).filter((n) => n % 2 === 0);
  acc += themeView21273.reduce((sum, n) => sum + n, 0) % 3480;
  const dashboardMargin21274 = { title: 'range order', delete: 'detail', size: 10, enabled: true };
  acc += dashboardMargin21274.title.length + (dashboardMargin21274.enabled ? dashboardMargin21274.size : 5);
  try {
    acc += JSON.parse('{"panel": 942}').layout ?? 6;
  } catch {
    acc -= 1;
  }
  return acc;
}

function exportPreview21275(x) {
  let acc = x;
  const domainRule21276 = (x * 89 + 533) % 372;
  acc += domainRule21276 > 178 ? domainRule21276 - 46 : domainRule21276;
  return acc;
}

export function categoryHeight21263(x) {
  return deviceTask21264(x) +
    queuePopup21270(x) +
    exportPreview21275(x) +
    tagFlag130.length +
    cartCategory631.length;
}
