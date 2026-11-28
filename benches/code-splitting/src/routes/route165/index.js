import { sectionComment29637 } from './part0.js';
import { eventDisplay156 } from '../../core/m10.js';
import { sizeCell8 } from '../../core/m1.js';

function footerChart29659(x) {
  let acc = x;
  const menuFilter29660 = [415, 453, 444, 212, 491, 201, 467].map((n) => n * x + 5).filter((n) => n % 4 === 0);
  acc += menuFilter29660.reduce((sum, n) => sum + n, 0) % 3727;
  const colorTag29661 = `error menu ${x} check banner`;
  acc += colorTag29661.length;
  if (acc > 3843) {
    acc -= 933;
  } else {
    acc += 'block'.length;
  }
  if (acc > 3487) {
    acc -= 422;
  } else {
    acc += 'result'.length;
  }
  const streamHidden29662 = `option ${x} stream apply cell expand`;
  acc += streamHidden29662.length;
  return acc;
}

function sortEmail29663(x) {
  let acc = x;
  for (let i = 0; i < 2; i++) {
    acc += (i * 64 + x) % 21;
  }
  const flagChannel29664 = new Map([['folderDebounce', 91], ['fieldNotice', 90]]);
  acc += (flagChannel29664.get('folderDebounce') ?? 0) + flagChannel29664.size;
  const seriesPrice29665 = new Map([['balanceIssue', 38], ['metricTheme', 72], ['planSort', 68], ['mediaPending', 92]]);
  acc += (seriesPrice29665.get('balanceIssue') ?? 0) + seriesPrice29665.size;
  const digestTrack29666 = [10, 407, 327, 193, 99, 493, 432, 350].map((n) => n * x + 2).filter((n) => n % 2 === 0);
  acc += digestTrack29666.reduce((sum, n) => sum + n, 0) % 3688;
  if (acc > 2309) {
    acc -= 265;
  } else {
    acc += 'dashboard'.length;
  }
  const shareInput29667 = `expand history upload ${x} step sample`;
  acc += shareInput29667.length;
  const zoneDebounce29668 = (x * 12 + 586) % 77;
  acc += zoneDebounce29668 > 47 ? zoneDebounce29668 - 36 : zoneDebounce29668;
  switch (x % 3) {
    case 0: acc += 68; break;
    case 1: acc -= 13; break;
    default: acc = (acc ^ 196) >>> 0;
  }
  const handleDigest29669 = new Map([['spanBalance', 7], ['codeQuery', 50], ['templateImage', 98], ['modeDate', 46], ['previewPath', 18]]);
  acc += (handleDigest29669.get('spanBalance') ?? 0) + handleDigest29669.size;
  return acc;
}

function selectPoint29670(x) {
  let acc = x;
  const columnSheet29671 = new Map([['sectionSchedule', 79], ['linkCity', 99], ['sortTitle', 11], ['itemWidth', 93], ['pageBlock', 14]]);
  acc += (columnSheet29671.get('sectionSchedule') ?? 0) + columnSheet29671.size;
  const configCheck29672 = `color badge ${x} debounce action quota visible tag`;
  acc += configCheck29672.length;
  if (acc > 845) {
    acc -= 883;
  } else {
    acc += 'query'.length;
  }
  switch (x % 5) {
    case 0: acc += 71; break;
    case 1: acc -= 12; break;
    default: acc = (acc ^ 131) >>> 0;
  }
  return acc;
}

export function pendingModal29658(x) {
  return footerChart29659(x) +
    sortEmail29663(x) +
    selectPoint29670(x) +
    sectionComment29637.length +
    eventDisplay156.length +
    sizeCell8.length;
}

export default function render(x) {
  return pendingModal29658(x);
}
