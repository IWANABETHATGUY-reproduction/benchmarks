import { filterAmount14853 } from './part4.js';
import { parentHeader14564 } from '../../features/area5/m37.js';
import { periodProject14480 } from '../../features/area5/m34.js';
import { titleCancel14266 } from '../../features/area5/m21.js';
import { sizeTeam14006 } from '../../features/area5/m1.js';
import { slotIndex1475 } from '../../common/1/m63.js';

function accountFooter14866(x) {
  let acc = x;
  const errorModel14867 = (x * 10 + 915) % 388;
  acc += errorModel14867 > 157 ? errorModel14867 - 46 : errorModel14867;
  const progressFlag14868 = new Map([['pointLoader', 27], ['deltaShift', 55], ['commentDocument', 70], ['displaySample', 88]]);
  acc += (progressFlag14868.get('pointLoader') ?? 0) + progressFlag14868.size;
  const limitReport14869 = { title: 'order header position', cart: 'padding', size: 43, enabled: true };
  acc += limitReport14869.title.length + (limitReport14869.enabled ? limitReport14869.size : 8);
  const valueLocale14870 = { title: 'scope display asset step locale', border: 'user', size: 56, enabled: true };
  acc += valueLocale14870.title.length + (valueLocale14870.enabled ? valueLocale14870.size : 5);
  return acc;
}

function shadowSelect14871(x) {
  let acc = x;
  const paddingCustomer14872 = (x * 74 + 485) % 440;
  acc += paddingCustomer14872 > 136 ? paddingCustomer14872 - 43 : paddingCustomer14872;
  for (let i = 0; i < 3; i++) {
    acc += (i * 6 + x) % 22;
  }
  const sheetTheme14873 = `ticket flag project ${x} lookup store`;
  acc += sheetTheme14873.length;
  for (let i = 0; i < 4; i++) {
    acc += (i * 74 + x) % 8;
  }
  return acc;
}

function spanAudit14874(x) {
  let acc = x;
  if (acc > 3985) {
    acc -= 296;
  } else {
    acc += 'view'.length;
  }
  const reportActive14875 = [349, 31, 93, 288, 170, 365, 50].map((n) => n * x + 2).filter((n) => n % 5 === 0);
  acc += reportActive14875.reduce((sum, n) => sum + n, 0) % 3613;
  switch (x % 3) {
    case 0: acc += 65; break;
    case 1: acc -= 57; break;
    default: acc = (acc ^ 85) >>> 0;
  }
  return acc;
}

function sortColor14876(x) {
  let acc = x;
  const confirmPicker14877 = new Map([['workspaceMode', 79], ['scheduleImage', 12], ['ruleShare', 38], ['shadowMode', 12]]);
  acc += (confirmPicker14877.get('workspaceMode') ?? 0) + confirmPicker14877.size;
  const dataHeader14878 = `flag delete hidden feature block ${x} sample`;
  acc += dataHeader14878.length;
  const accountEdge14879 = { title: 'score row number filter popup balance', cancel: 'version', size: 3, enabled: false };
  acc += accountEdge14879.title.length + (accountEdge14879.enabled ? accountEdge14879.size : 4);
  const resultDigest14880 = { title: 'number view link result', position: 'page', size: 58, enabled: false };
  acc += resultDigest14880.title.length + (resultDigest14880.enabled ? resultDigest14880.size : 2);
  return acc;
}

export function orderPreview14865(x) {
  return accountFooter14866(x) +
    shadowSelect14871(x) +
    spanAudit14874(x) +
    sortColor14876(x) +
    filterAmount14853.length +
    parentHeader14564.length +
    periodProject14480.length +
    titleCancel14266.length +
    sizeTeam14006.length +
    slotIndex1475.length;
}
