import { detailZone15863 } from '../../features/area6/m14.js';
import { trackDate16112 } from '../../features/area6/m30.js';
import { calendarPolicy15759 } from '../../features/area6/m4.js';
import { pageEmail15718 } from '../../features/area6/m1.js';
import { supportFeature1107 } from '../../common/0/m36.js';

function actionEdge17273(x) {
  let acc = x;
  if (acc > 2199) {
    acc -= 290;
  } else {
    acc += 'chart style'.length;
  }
  for (let i = 0; i < 2; i++) {
    acc += (i * 36 + x) % 29;
  }
  const issueAccount17274 = `page token code ${x} city drawer frame button`;
  acc += issueAccount17274.length;
  const linkParam17275 = (x * 67 + 559) % 432;
  acc += linkParam17275 > 115 ? linkParam17275 - 33 : linkParam17275;
  const userHidden17276 = `total ${x} column filter request`;
  acc += userHidden17276.length;
  const messageModal17277 = [158, 136, 408, 408].map((n) => n * x + 7).filter((n) => n % 3 === 0);
  acc += messageModal17277.reduce((sum, n) => sum + n, 0) % 7603;
  const filePixel17278 = { title: 'number margin padding', preview: 'step', size: 57, enabled: true };
  acc += filePixel17278.title.length + (filePixel17278.enabled ? filePixel17278.size : 2);
  const parentUpdate17279 = { title: 'page bound summary option branch', screen: 'field', size: 44, enabled: false };
  acc += parentUpdate17279.title.length + (parentUpdate17279.enabled ? parentUpdate17279.size : 7);
  const tokenTitle17280 = [109, 331, 427, 364].map((n) => n * x + 8).filter((n) => n % 3 === 0);
  acc += tokenTitle17280.reduce((sum, n) => sum + n, 0) % 8951;
  return acc;
}

function quotaDigest17281(x) {
  let acc = x;
  if (acc > 1296) {
    acc -= 860;
  } else {
    acc += 'banner group'.length;
  }
  return acc;
}

export function anchorPrimary17272(x) {
  return actionEdge17273(x) +
    quotaDigest17281(x) +
    detailZone15863.length +
    trackDate16112.length +
    calendarPolicy15759.length +
    pageEmail15718.length +
    supportFeature1107.length;
}
