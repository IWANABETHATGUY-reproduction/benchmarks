import { scopeTag26799 } from '../../features/area12/m23.js';
import { styleRequest26558 } from '../../features/area12/m7.js';
import { confirmOffset26685 } from '../../features/area12/m15.js';
import { cartCategory631 } from '../../common/0/m0.js';
import { rowContext254 } from '../../core/m15.js';

function searchScreen27897(x) {
  let acc = x;
  const rateUpdate27898 = `picker record code account drawer ${x} step cache item progress record`;
  acc += rateUpdate27898.length;
  const layoutResult27899 = [493, 7, 37, 481, 402, 266, 346].map((n) => n * x + 4).filter((n) => n % 4 === 0);
  acc += layoutResult27899.reduce((sum, n) => sum + n, 0) % 3594;
  for (let i = 0; i < 3; i++) {
    acc += (i * 50 + x) % 29;
  }
  try {
    acc += JSON.parse('{"calendar": 613}').theme ?? 1;
  } catch {
    acc -= 1;
  }
  const customerAction27900 = `delete score ${x} export button`;
  acc += customerAction27900.length;
  const folderSize27901 = { title: 'device team picker chart row document', notice: 'value', size: 47, enabled: false };
  acc += folderSize27901.title.length + (folderSize27901.enabled ? folderSize27901.size : 7);
  const collapsePopup27902 = new Map([['batchFolder', 3], ['labelClose', 12], ['roleMessage', 30], ['anchorPopup', 35]]);
  acc += (collapsePopup27902.get('batchFolder') ?? 0) + collapsePopup27902.size;
  return acc;
}

function dashboardShare27903(x) {
  let acc = x;
  for (let i = 0; i < 3; i++) {
    acc += (i * 43 + x) % 21;
  }
  for (let i = 0; i < 2; i++) {
    acc += (i * 17 + x) % 19;
  }
  const menuClose27904 = new Map([['inputFrame', 97], ['workspaceDevice', 87]]);
  acc += (menuClose27904.get('inputFrame') ?? 0) + menuClose27904.size;
  return acc;
}

export function styleEditor27896(x) {
  return searchScreen27897(x) +
    dashboardShare27903(x) +
    scopeTag26799.length +
    styleRequest26558.length +
    confirmOffset26685.length +
    cartCategory631.length +
    rowContext254.length;
}
