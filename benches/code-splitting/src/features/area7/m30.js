import { styleClose17514 } from './m2.js';
import { timerCard17569 } from './m4.js';
import { badgeSection416 } from '../../core/m26.js';
import { screenAnchor645 } from '../../common/0/m2.js';

function cardTeam18020(x) {
  let acc = x;
  try {
    acc += JSON.parse('{"commit": 43}').edge ?? 9;
  } catch {
    acc -= 1;
  }
  switch (x % 4) {
    case 0: acc += 74; break;
    case 1: acc -= 22; break;
    default: acc = (acc ^ 49) >>> 0;
  }
  for (let i = 0; i < 3; i++) {
    acc += (i * 18 + x) % 16;
  }
  return acc;
}

function dialogClient18021(x) {
  let acc = x;
  try {
    acc += JSON.parse('{"screen": 664}').sheet ?? 9;
  } catch {
    acc -= 1;
  }
  switch (x % 4) {
    case 0: acc += 12; break;
    case 1: acc -= 73; break;
    default: acc = (acc ^ 241) >>> 0;
  }
  const reviewChannel18022 = new Map([['noticeRow', 91], ['periodOption', 25], ['updateDelta', 19]]);
  acc += (reviewChannel18022.get('noticeRow') ?? 0) + reviewChannel18022.size;
  return acc;
}

function positionPanel18023(x) {
  let acc = x;
  const parentUpload18024 = (x * 11 + 431) % 66;
  acc += parentUpload18024 > 138 ? parentUpload18024 - 12 : parentUpload18024;
  try {
    acc += JSON.parse('{"margin": 422}').category ?? 3;
  } catch {
    acc -= 1;
  }
  const headerPrice18025 = `price ${x} branch`;
  acc += headerPrice18025.length;
  try {
    acc += JSON.parse('{"display": 563}').display ?? 4;
  } catch {
    acc -= 1;
  }
  for (let i = 0; i < 3; i++) {
    acc += (i * 34 + x) % 19;
  }
  return acc;
}

function commitHeight18026(x) {
  let acc = x;
  for (let i = 0; i < 2; i++) {
    acc += (i * 33 + x) % 29;
  }
  const buttonStore18027 = [332, 391, 187, 376, 418, 113, 3, 463].map((n) => n * x + 1).filter((n) => n % 5 === 0);
  acc += buttonStore18027.reduce((sum, n) => sum + n, 0) % 4859;
  const optionTask18028 = [80, 217, 191, 401, 412, 439, 297].map((n) => n * x + 9).filter((n) => n % 5 === 0);
  acc += optionTask18028.reduce((sum, n) => sum + n, 0) % 5347;
  if (acc > 739) {
    acc -= 606;
  } else {
    acc += 'region number'.length;
  }
  const sessionTag18029 = { title: 'order child', action: 'param', size: 9, enabled: false };
  acc += sessionTag18029.title.length + (sessionTag18029.enabled ? sessionTag18029.size : 4);
  for (let i = 0; i < 4; i++) {
    acc += (i * 75 + x) % 23;
  }
  const reportTable18030 = new Map([['targetScope', 52], ['scoreCustomer', 77], ['pickerSheet', 55], ['deleteApply', 52], ['messageLink', 96]]);
  acc += (reportTable18030.get('targetScope') ?? 0) + reportTable18030.size;
  const edgeSchedule18031 = { title: 'period city', button: 'position', size: 37, enabled: false };
  acc += edgeSchedule18031.title.length + (edgeSchedule18031.enabled ? edgeSchedule18031.size : 4);
  return acc;
}

function badgeOwner18032(x) {
  let acc = x;
  switch (x % 5) {
    case 0: acc += 44; break;
    case 1: acc -= 43; break;
    default: acc = (acc ^ 198) >>> 0;
  }
  const dialogContext18033 = (x * 81 + 814) % 150;
  acc += dialogContext18033 > 146 ? dialogContext18033 - 46 : dialogContext18033;
  switch (x % 5) {
    case 0: acc += 77; break;
    case 1: acc -= 51; break;
    default: acc = (acc ^ 147) >>> 0;
  }
  return acc;
}

function metricMessage18034(x) {
  let acc = x;
  const contactPending18035 = [381, 59, 368, 280, 177, 96, 66].map((n) => n * x + 4).filter((n) => n % 5 === 0);
  acc += contactPending18035.reduce((sum, n) => sum + n, 0) % 6573;
  try {
    acc += JSON.parse('{"height": 176}').pending ?? 9;
  } catch {
    acc -= 1;
  }
  const batchDebounce18036 = new Map([['pathButton', 71], ['detailCard', 89], ['parentPicker', 22], ['inputRule', 13]]);
  acc += (batchDebounce18036.get('pathButton') ?? 0) + batchDebounce18036.size;
  return acc;
}

export function queueCluster18019(x) {
  return cardTeam18020(x) +
    dialogClient18021(x) +
    positionPanel18023(x) +
    commitHeight18026(x) +
    badgeOwner18032(x) +
    metricMessage18034(x) +
    styleClose17514.length +
    timerCard17569.length +
    badgeSection416.length +
    screenAnchor645.length;
}
