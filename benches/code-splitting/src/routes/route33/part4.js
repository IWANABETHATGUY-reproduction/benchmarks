import { tagStore8868 } from '../../features/area2/m0.js';
import { expandWorkspace9296 } from '../../features/area2/m16.js';
import { displayBound8902 } from '../../features/area2/m1.js';
import { headerIcon993 } from '../../common/0/m28.js';

function activeBuffer10450(x) {
  let acc = x;
  const quotaLayout10451 = (x * 77 + 27) % 195;
  acc += quotaLayout10451 > 185 ? quotaLayout10451 - 41 : quotaLayout10451;
  if (acc > 1091) {
    acc -= 519;
  } else {
    acc += 'parent menu invoice'.length;
  }
  const modelCommit10452 = [296, 271, 394, 226, 257, 454].map((n) => n * x + 5).filter((n) => n % 3 === 0);
  acc += modelCommit10452.reduce((sum, n) => sum + n, 0) % 3842;
  return acc;
}

function menuCalendar10453(x) {
  let acc = x;
  try {
    acc += JSON.parse('{"picker": 764}').trend ?? 6;
  } catch {
    acc -= 1;
  }
  for (let i = 0; i < 4; i++) {
    acc += (i * 4 + x) % 16;
  }
  switch (x % 3) {
    case 0: acc += 98; break;
    case 1: acc -= 99; break;
    default: acc = (acc ^ 127) >>> 0;
  }
  if (acc > 3117) {
    acc -= 116;
  } else {
    acc += 'model folder'.length;
  }
  for (let i = 0; i < 3; i++) {
    acc += (i * 43 + x) % 9;
  }
  return acc;
}

function activeRule10454(x) {
  let acc = x;
  const tablePage10455 = [476, 333, 171, 215, 102, 82, 20].map((n) => n * x + 3).filter((n) => n % 4 === 0);
  acc += tablePage10455.reduce((sum, n) => sum + n, 0) % 5228;
  switch (x % 5) {
    case 0: acc += 69; break;
    case 1: acc -= 89; break;
    default: acc = (acc ^ 121) >>> 0;
  }
  for (let i = 0; i < 3; i++) {
    acc += (i * 40 + x) % 23;
  }
  for (let i = 0; i < 2; i++) {
    acc += (i * 9 + x) % 30;
  }
  const totalContent10456 = new Map([['draftEntry', 96], ['scaleTrack', 88], ['hoverPath', 5], ['hoverContent', 58], ['sectionNotice', 95]]);
  acc += (totalContent10456.get('draftEntry') ?? 0) + totalContent10456.size;
  const settingTrack10457 = [137, 77, 359].map((n) => n * x + 6).filter((n) => n % 4 === 0);
  acc += settingTrack10457.reduce((sum, n) => sum + n, 0) % 4853;
  return acc;
}

export function localeModal10449(x) {
  return activeBuffer10450(x) +
    menuCalendar10453(x) +
    activeRule10454(x) +
    tagStore8868.length +
    expandWorkspace9296.length +
    displayBound8902.length +
    headerIcon993.length;
}
