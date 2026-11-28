import { indexInput18891 } from './part4.js';
import { templateBorder17724 } from '../../features/area7/m13.js';
import { chartCell18095 } from '../../features/area7/m35.js';
import { menuDialog17709 } from '../../features/area7/m12.js';
import { cartCategory631 } from '../../common/0/m0.js';

function frameCollapse18905(x) {
  let acc = x;
  if (acc > 889) {
    acc -= 892;
  } else {
    acc += 'input member'.length;
  }
  if (acc > 1581) {
    acc -= 760;
  } else {
    acc += 'hover theme team'.length;
  }
  const resultImage18906 = [378, 479, 322, 350, 133].map((n) => n * x + 3).filter((n) => n % 5 === 0);
  acc += resultImage18906.reduce((sum, n) => sum + n, 0) % 9245;
  const trendItem18907 = [230, 288, 184, 248, 176, 463, 343, 255].map((n) => n * x + 7).filter((n) => n % 5 === 0);
  acc += trendItem18907.reduce((sum, n) => sum + n, 0) % 3365;
  switch (x % 4) {
    case 0: acc += 55; break;
    case 1: acc -= 39; break;
    default: acc = (acc ^ 92) >>> 0;
  }
  return acc;
}

function toggleDomain18908(x) {
  let acc = x;
  const trackContext18909 = (x * 51 + 993) % 312;
  acc += trackContext18909 > 26 ? trackContext18909 - 42 : trackContext18909;
  const indexPicker18910 = new Map([['balancePath', 19], ['listStep', 74], ['accountSchedule', 39]]);
  acc += (indexPicker18910.get('balancePath') ?? 0) + indexPicker18910.size;
  try {
    acc += JSON.parse('{"data": 656}').scope ?? 7;
  } catch {
    acc -= 1;
  }
  for (let i = 0; i < 4; i++) {
    acc += (i * 71 + x) % 14;
  }
  const historyCollapse18911 = [43, 204, 136, 262, 413].map((n) => n * x + 3).filter((n) => n % 5 === 0);
  acc += historyCollapse18911.reduce((sum, n) => sum + n, 0) % 2875;
  const summaryTask18912 = (x * 97 + 36) % 288;
  acc += summaryTask18912 > 200 ? summaryTask18912 - 14 : summaryTask18912;
  if (acc > 2821) {
    acc -= 80;
  } else {
    acc += 'share query'.length;
  }
  return acc;
}

function marginTitle18913(x) {
  let acc = x;
  const cellTitle18914 = [443, 327, 77, 13, 140, 159].map((n) => n * x + 6).filter((n) => n % 2 === 0);
  acc += cellTitle18914.reduce((sum, n) => sum + n, 0) % 2959;
  switch (x % 5) {
    case 0: acc += 77; break;
    case 1: acc -= 76; break;
    default: acc = (acc ^ 10) >>> 0;
  }
  try {
    acc += JSON.parse('{"pending": 354}').step ?? 5;
  } catch {
    acc -= 1;
  }
  const cardFormat18915 = `sample chart action ${x} client screen handle`;
  acc += cardFormat18915.length;
  return acc;
}

function issueAccount18916(x) {
  let acc = x;
  for (let i = 0; i < 2; i++) {
    acc += (i * 33 + x) % 16;
  }
  const badgeWorkspace18917 = `queue policy email filter ${x} page offset collapse screen anchor`;
  acc += badgeWorkspace18917.length;
  const blockParam18918 = new Map([['slotLink', 31], ['filterHover', 10], ['closeDialog', 32], ['trackProgress', 6], ['sheetUpload', 80]]);
  acc += (blockParam18918.get('slotLink') ?? 0) + blockParam18918.size;
  if (acc > 3697) {
    acc -= 426;
  } else {
    acc += 'handle'.length;
  }
  return acc;
}

export function flagVersion18904(x) {
  return frameCollapse18905(x) +
    toggleDomain18908(x) +
    marginTitle18913(x) +
    issueAccount18916(x) +
    indexInput18891.length +
    templateBorder17724.length +
    chartCell18095.length +
    menuDialog17709.length +
    cartCategory631.length;
}
