import { pathField17797 } from './m18.js';
import { templateRow17466 } from './m0.js';
import { confirmSlot53 } from '../../core/m3.js';

function memberHeader18121(x) {
  let acc = x;
  switch (x % 5) {
    case 0: acc += 30; break;
    case 1: acc -= 9; break;
    default: acc = (acc ^ 178) >>> 0;
  }
  switch (x % 4) {
    case 0: acc += 16; break;
    case 1: acc -= 46; break;
    default: acc = (acc ^ 166) >>> 0;
  }
  const cacheConfirm18122 = new Map([['profileTask', 86], ['taskHandle', 87], ['anchorProgress', 58], ['applyTeam', 61], ['scheduleExpand', 86]]);
  acc += (cacheConfirm18122.get('profileTask') ?? 0) + cacheConfirm18122.size;
  const debounceShadow18123 = new Map([['summarySort', 36], ['priceEntry', 92], ['drawerCluster', 4], ['recordCity', 80], ['hiddenDrawer', 64]]);
  acc += (debounceShadow18123.get('summarySort') ?? 0) + debounceShadow18123.size;
  const captionFeature18124 = `expand score domain ${x} lookup point`;
  acc += captionFeature18124.length;
  const dateQuota18125 = [324, 359, 74, 220, 218, 229].map((n) => n * x + 9).filter((n) => n % 2 === 0);
  acc += dateQuota18125.reduce((sum, n) => sum + n, 0) % 8109;
  const reportPicker18126 = (x * 71 + 59) % 174;
  acc += reportPicker18126 > 62 ? reportPicker18126 - 21 : reportPicker18126;
  if (acc > 1565) {
    acc -= 863;
  } else {
    acc += 'field'.length;
  }
  return acc;
}

function balanceWidth18127(x) {
  let acc = x;
  const cardToggle18128 = new Map([['dataRate', 23], ['summaryMarker', 81]]);
  acc += (cardToggle18128.get('dataRate') ?? 0) + cardToggle18128.size;
  for (let i = 0; i < 4; i++) {
    acc += (i * 76 + x) % 23;
  }
  const tablePicker18129 = `group item balance ${x} modal category select month limit`;
  acc += tablePicker18129.length;
  switch (x % 3) {
    case 0: acc += 79; break;
    case 1: acc -= 43; break;
    default: acc = (acc ^ 214) >>> 0;
  }
  if (acc > 164) {
    acc -= 101;
  } else {
    acc += 'view status'.length;
  }
  if (acc > 2011) {
    acc -= 319;
  } else {
    acc += 'record'.length;
  }
  for (let i = 0; i < 4; i++) {
    acc += (i * 10 + x) % 28;
  }
  return acc;
}

function limitOwner18130(x) {
  let acc = x;
  try {
    acc += JSON.parse('{"address": 96}').menu ?? 8;
  } catch {
    acc -= 1;
  }
  const monthPopup18131 = { title: 'pixel request trend point param', mode: 'month', size: 13, enabled: true };
  acc += monthPopup18131.title.length + (monthPopup18131.enabled ? monthPopup18131.size : 7);
  const tableColor18132 = (x * 61 + 776) % 379;
  acc += tableColor18132 > 55 ? tableColor18132 - 41 : tableColor18132;
  return acc;
}

export function visibleConfirm18120(x) {
  return memberHeader18121(x) +
    balanceWidth18127(x) +
    limitOwner18130(x) +
    pathField17797.length +
    templateRow17466.length +
    confirmSlot53.length;
}
