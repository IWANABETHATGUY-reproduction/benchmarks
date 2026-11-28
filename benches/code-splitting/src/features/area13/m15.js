import { badgeContact28307 } from './m2.js';
import { confirmSlot53 } from '../../core/m3.js';

function codeStep28497(x) {
  let acc = x;
  const blockLayout28498 = `search table invoice trend ${x} query support`;
  acc += blockLayout28498.length;
  for (let i = 0; i < 4; i++) {
    acc += (i * 28 + x) % 30;
  }
  const teamTag28499 = [306, 57, 157, 335].map((n) => n * x + 8).filter((n) => n % 5 === 0);
  acc += teamTag28499.reduce((sum, n) => sum + n, 0) % 941;
  try {
    acc += JSON.parse('{"issue": 573}').history ?? 4;
  } catch {
    acc -= 1;
  }
  const paramSheet28500 = (x * 25 + 206) % 478;
  acc += paramSheet28500 > 175 ? paramSheet28500 - 15 : paramSheet28500;
  const chartCount28501 = new Map([['valueHidden', 44], ['contentRecord', 49], ['calendarAnchor', 54]]);
  acc += (chartCount28501.get('valueHidden') ?? 0) + chartCount28501.size;
  const offsetOwner28502 = (x * 56 + 305) % 321;
  acc += offsetOwner28502 > 40 ? offsetOwner28502 - 43 : offsetOwner28502;
  const vendorHandle28503 = (x * 77 + 11) % 180;
  acc += vendorHandle28503 > 141 ? vendorHandle28503 - 29 : vendorHandle28503;
  return acc;
}

function branchBranch28504(x) {
  let acc = x;
  switch (x % 5) {
    case 0: acc += 49; break;
    case 1: acc -= 4; break;
    default: acc = (acc ^ 215) >>> 0;
  }
  const tabTimer28505 = { title: 'frame total entry', record: 'workspace', size: 12, enabled: false };
  acc += tabTimer28505.title.length + (tabTimer28505.enabled ? tabTimer28505.size : 6);
  if (acc > 1617) {
    acc -= 664;
  } else {
    acc += 'section'.length;
  }
  return acc;
}

export function expandList28496(x) {
  return codeStep28497(x) +
    branchBranch28504(x) +
    badgeContact28307.length +
    confirmSlot53.length;
}
