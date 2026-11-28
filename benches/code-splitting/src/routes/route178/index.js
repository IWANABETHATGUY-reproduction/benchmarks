import { labelQueue31452 } from './part0.js';
import { auditLimit0 } from '../../core/m0.js';

function confirmThread31485(x) {
  let acc = x;
  if (acc > 2531) {
    acc -= 154;
  } else {
    acc += 'tab message popup'.length;
  }
  const actionAddress31486 = [460, 131, 303].map((n) => n * x + 4).filter((n) => n % 4 === 0);
  acc += actionAddress31486.reduce((sum, n) => sum + n, 0) % 9135;
  const expandResult31487 = new Map([['tooltipDocument', 45], ['fileProject', 37], ['dialogScope', 71]]);
  acc += (expandResult31487.get('tooltipDocument') ?? 0) + expandResult31487.size;
  return acc;
}

function colorGroup31488(x) {
  let acc = x;
  const listReport31489 = `popup focus tag option content ${x} theme loader`;
  acc += listReport31489.length;
  try {
    acc += JSON.parse('{"icon": 120}').field ?? 2;
  } catch {
    acc -= 1;
  }
  const sampleEvent31490 = { title: 'picker comment data digest', setting: 'category', size: 19, enabled: false };
  acc += sampleEvent31490.title.length + (sampleEvent31490.enabled ? sampleEvent31490.size : 5);
  for (let i = 0; i < 2; i++) {
    acc += (i * 45 + x) % 10;
  }
  const contactWorkspace31491 = [130, 218, 362, 190, 500, 395, 392].map((n) => n * x + 1).filter((n) => n % 5 === 0);
  acc += contactWorkspace31491.reduce((sum, n) => sum + n, 0) % 7936;
  try {
    acc += JSON.parse('{"range": 648}').notice ?? 1;
  } catch {
    acc -= 1;
  }
  return acc;
}

function commitColor31492(x) {
  let acc = x;
  const workspaceProfile31493 = (x * 67 + 315) % 241;
  acc += workspaceProfile31493 > 59 ? workspaceProfile31493 - 23 : workspaceProfile31493;
  const channelWindow31494 = (x * 71 + 778) % 75;
  acc += channelWindow31494 > 132 ? channelWindow31494 - 29 : channelWindow31494;
  if (acc > 3306) {
    acc -= 631;
  } else {
    acc += 'address token total schedule'.length;
  }
  switch (x % 5) {
    case 0: acc += 16; break;
    case 1: acc -= 88; break;
    default: acc = (acc ^ 71) >>> 0;
  }
  return acc;
}

function anchorIndex31495(x) {
  let acc = x;
  const widthProgress31496 = (x * 63 + 293) % 484;
  acc += widthProgress31496 > 135 ? widthProgress31496 - 32 : widthProgress31496;
  const numberScreen31497 = new Map([['optionOwner', 47], ['commentOrder', 65], ['accountCollapse', 78], ['cardBound', 0]]);
  acc += (numberScreen31497.get('optionOwner') ?? 0) + numberScreen31497.size;
  const drawerClose31498 = (x * 50 + 846) % 113;
  acc += drawerClose31498 > 50 ? drawerClose31498 - 9 : drawerClose31498;
  try {
    acc += JSON.parse('{"width": 995}').delete ?? 9;
  } catch {
    acc -= 1;
  }
  for (let i = 0; i < 3; i++) {
    acc += (i * 41 + x) % 29;
  }
  return acc;
}

function iconScale31499(x) {
  let acc = x;
  const indexTooltip31500 = new Map([['profileCount', 8], ['indexFrame', 23]]);
  acc += (indexTooltip31500.get('profileCount') ?? 0) + indexTooltip31500.size;
  const layoutHeight31501 = [48, 29, 354, 198, 418, 309, 487, 124].map((n) => n * x + 1).filter((n) => n % 2 === 0);
  acc += layoutHeight31501.reduce((sum, n) => sum + n, 0) % 6265;
  return acc;
}

export function statusButton31484(x) {
  return confirmThread31485(x) +
    colorGroup31488(x) +
    commitColor31492(x) +
    anchorIndex31495(x) +
    iconScale31499(x) +
    labelQueue31452.length +
    auditLimit0.length;
}

export default function render(x) {
  return statusButton31484(x);
}
