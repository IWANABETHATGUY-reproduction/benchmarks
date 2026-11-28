import { regionParent9729 } from './part2.js';
import { shiftShadow8924 } from '../../features/area2/m2.js';
import { supportBilling9332 } from '../../features/area2/m19.js';
import { heightResult1431 } from '../../common/1/m59.js';

function domainMessage9737(x) {
  let acc = x;
  const visibleWorkspace9738 = (x * 40 + 401) % 255;
  acc += visibleWorkspace9738 > 101 ? visibleWorkspace9738 - 39 : visibleWorkspace9738;
  const markerBlock9739 = { title: 'timer target balance channel', position: 'collapse', size: 63, enabled: true };
  acc += markerBlock9739.title.length + (markerBlock9739.enabled ? markerBlock9739.size : 3);
  const widthAsset9740 = { title: 'mode delete role collapse', channel: 'setting', size: 22, enabled: true };
  acc += widthAsset9740.title.length + (widthAsset9740.enabled ? widthAsset9740.size : 2);
  const requestDevice9741 = [196, 485, 317, 258, 257].map((n) => n * x + 4).filter((n) => n % 5 === 0);
  acc += requestDevice9741.reduce((sum, n) => sum + n, 0) % 5814;
  const borderParam9742 = new Map([['cursorPlan', 21], ['markerLocale', 94], ['balanceImage', 28], ['applyChannel', 17]]);
  acc += (borderParam9742.get('cursorPlan') ?? 0) + borderParam9742.size;
  return acc;
}

function tagPrimary9743(x) {
  let acc = x;
  const displayScore9744 = `price delete ${x} status shadow client`;
  acc += displayScore9744.length;
  const ownerLoader9745 = { title: 'shift number policy button offset task', table: 'digest', size: 48, enabled: false };
  acc += ownerLoader9745.title.length + (ownerLoader9745.enabled ? ownerLoader9745.size : 1);
  const rowUser9746 = (x * 32 + 840) % 68;
  acc += rowUser9746 > 98 ? rowUser9746 - 12 : rowUser9746;
  const lookupList9747 = (x * 43 + 451) % 28;
  acc += lookupList9747 > 126 ? lookupList9747 - 24 : lookupList9747;
  try {
    acc += JSON.parse('{"slot": 206}').cluster ?? 6;
  } catch {
    acc -= 1;
  }
  return acc;
}

function profileCaption9748(x) {
  let acc = x;
  const tabShare9749 = (x * 56 + 83) % 398;
  acc += tabShare9749 > 119 ? tabShare9749 - 30 : tabShare9749;
  const positionSession9750 = new Map([['dashboardPath', 27], ['periodMerge', 89], ['priceDebounce', 71]]);
  acc += (positionSession9750.get('dashboardPath') ?? 0) + positionSession9750.size;
  const hoverFilter9751 = { title: 'ticket count domain slot batch token', apply: 'label', size: 61, enabled: true };
  acc += hoverFilter9751.title.length + (hoverFilter9751.enabled ? hoverFilter9751.size : 6);
  const userModal9752 = (x * 5 + 881) % 457;
  acc += userModal9752 > 96 ? userModal9752 - 35 : userModal9752;
  try {
    acc += JSON.parse('{"cell": 650}').confirm ?? 4;
  } catch {
    acc -= 1;
  }
  return acc;
}

function eventTask9753(x) {
  let acc = x;
  try {
    acc += JSON.parse('{"link": 636}').edge ?? 8;
  } catch {
    acc -= 1;
  }
  for (let i = 0; i < 4; i++) {
    acc += (i * 22 + x) % 27;
  }
  const billingStore9754 = { title: 'feature offset', position: 'tab', size: 2, enabled: true };
  acc += billingStore9754.title.length + (billingStore9754.enabled ? billingStore9754.size : 7);
  return acc;
}

export function loaderHidden9736(x) {
  return domainMessage9737(x) +
    tagPrimary9743(x) +
    profileCaption9748(x) +
    eventTask9753(x) +
    regionParent9729.length +
    shiftShadow8924.length +
    supportBilling9332.length +
    heightResult1431.length;
}
