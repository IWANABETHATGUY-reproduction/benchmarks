import { anchorPrimary17272 } from './part4.js';
import { sessionMarker16210 } from '../../features/area6/m36.js';
import { storeTemplate15797 } from '../../features/area6/m8.js';

function headerParent17283(x) {
  let acc = x;
  const sizeDate17284 = `share banner delta ${x} color page balance`;
  acc += sizeDate17284.length;
  switch (x % 4) {
    case 0: acc += 48; break;
    case 1: acc -= 91; break;
    default: acc = (acc ^ 186) >>> 0;
  }
  const shiftLabel17285 = [434, 78, 431, 261].map((n) => n * x + 8).filter((n) => n % 3 === 0);
  acc += shiftLabel17285.reduce((sum, n) => sum + n, 0) % 3231;
  return acc;
}

function menuRecord17286(x) {
  let acc = x;
  const layoutShadow17287 = `rule loader ${x} calendar`;
  acc += layoutShadow17287.length;
  const domainBranch17288 = { title: 'anchor trend project', order: 'domain', size: 36, enabled: true };
  acc += domainBranch17288.title.length + (domainBranch17288.enabled ? domainBranch17288.size : 3);
  const badgeContact17289 = [178, 492, 441].map((n) => n * x + 3).filter((n) => n % 5 === 0);
  acc += badgeContact17289.reduce((sum, n) => sum + n, 0) % 4369;
  const anchorPrimary17290 = new Map([['childCache', 24], ['cardMode', 34], ['groupCheck', 31], ['collapseEntry', 27], ['popupHistory', 35]]);
  acc += (anchorPrimary17290.get('childCache') ?? 0) + anchorPrimary17290.size;
  const recordQuota17291 = [128, 66, 409, 61].map((n) => n * x + 3).filter((n) => n % 4 === 0);
  acc += recordQuota17291.reduce((sum, n) => sum + n, 0) % 3594;
  if (acc > 2363) {
    acc -= 322;
  } else {
    acc += 'draft icon'.length;
  }
  try {
    acc += JSON.parse('{"template": 700}').context ?? 2;
  } catch {
    acc -= 1;
  }
  return acc;
}

export function debounceScreen17282(x) {
  return headerParent17283(x) +
    menuRecord17286(x) +
    anchorPrimary17272.length +
    sessionMarker16210.length +
    storeTemplate15797.length;
}
