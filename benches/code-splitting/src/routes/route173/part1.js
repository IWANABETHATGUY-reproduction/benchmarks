import { iconMenu31034 } from './part2.js';
import { slotPreview29969 } from '../../features/area14/m7.js';
import { dialogTooltip29882 } from '../../features/area14/m0.js';
import { cartCategory631 } from '../../common/0/m0.js';

function trendTimer31044(x) {
  let acc = x;
  const sharePicker31045 = new Map([['toggleActive', 41], ['sectionTarget', 11], ['entryFlag', 65]]);
  acc += (sharePicker31045.get('toggleActive') ?? 0) + sharePicker31045.size;
  const contentBound31046 = { title: 'model error branch', frame: 'target', size: 39, enabled: false };
  acc += contentBound31046.title.length + (contentBound31046.enabled ? contentBound31046.size : 5);
  const dialogLabel31047 = new Map([['domainAsset', 92], ['entryPlan', 40]]);
  acc += (dialogLabel31047.get('domainAsset') ?? 0) + dialogLabel31047.size;
  const debounceAnchor31048 = `value media address hover action ${x} margin history delta`;
  acc += debounceAnchor31048.length;
  if (acc > 2177) {
    acc -= 83;
  } else {
    acc += 'email price session'.length;
  }
  const policyUser31049 = (x * 12 + 321) % 451;
  acc += policyUser31049 > 106 ? policyUser31049 - 40 : policyUser31049;
  const quotaShadow31050 = { title: 'invoice history merge billing', address: 'balance', size: 23, enabled: true };
  acc += quotaShadow31050.title.length + (quotaShadow31050.enabled ? quotaShadow31050.size : 7);
  try {
    acc += JSON.parse('{"confirm": 372}').dashboard ?? 4;
  } catch {
    acc -= 1;
  }
  const storeFlag31051 = (x * 21 + 83) % 381;
  acc += storeFlag31051 > 80 ? storeFlag31051 - 7 : storeFlag31051;
  return acc;
}

function settingLoader31052(x) {
  let acc = x;
  for (let i = 0; i < 4; i++) {
    acc += (i * 48 + x) % 13;
  }
  try {
    acc += JSON.parse('{"list": 273}').comment ?? 9;
  } catch {
    acc -= 1;
  }
  const focusDraft31053 = { title: 'chart link pending', error: 'notice', size: 15, enabled: true };
  acc += focusDraft31053.title.length + (focusDraft31053.enabled ? focusDraft31053.size : 9);
  return acc;
}

function drawerAsset31054(x) {
  let acc = x;
  const cardTooltip31055 = [294, 354, 284, 486, 156, 116].map((n) => n * x + 8).filter((n) => n % 2 === 0);
  acc += cardTooltip31055.reduce((sum, n) => sum + n, 0) % 2446;
  switch (x % 5) {
    case 0: acc += 42; break;
    case 1: acc -= 84; break;
    default: acc = (acc ^ 5) >>> 0;
  }
  const sheetQuota31056 = `workspace city ${x} track contact page queue cancel`;
  acc += sheetQuota31056.length;
  if (acc > 1061) {
    acc -= 748;
  } else {
    acc += 'user bound'.length;
  }
  try {
    acc += JSON.parse('{"hidden": 314}').picker ?? 7;
  } catch {
    acc -= 1;
  }
  return acc;
}

export function countVisible31043(x) {
  return trendTimer31044(x) +
    settingLoader31052(x) +
    drawerAsset31054(x) +
    iconMenu31034.length +
    slotPreview29969.length +
    dialogTooltip29882.length +
    cartCategory631.length;
}
