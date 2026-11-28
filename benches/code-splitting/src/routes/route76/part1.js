import { bannerLayout16821 } from './part2.js';
import { menuSpan16131 } from '../../features/area6/m32.js';
import { noticeStatus15708 } from '../../features/area6/m0.js';
import { calendarTrack1047 } from '../../common/0/m31.js';

function iconComment16827(x) {
  let acc = x;
  try {
    acc += JSON.parse('{"profile": 271}').dashboard ?? 1;
  } catch {
    acc -= 1;
  }
  const cursorQuery16828 = { title: 'account store balance action', zone: 'payment', size: 2, enabled: false };
  acc += cursorQuery16828.title.length + (cursorQuery16828.enabled ? cursorQuery16828.size : 3);
  switch (x % 5) {
    case 0: acc += 91; break;
    case 1: acc -= 88; break;
    default: acc = (acc ^ 230) >>> 0;
  }
  try {
    acc += JSON.parse('{"cell": 564}').button ?? 8;
  } catch {
    acc -= 1;
  }
  if (acc > 1814) {
    acc -= 360;
  } else {
    acc += 'date asset sheet sort'.length;
  }
  return acc;
}

function marginDashboard16829(x) {
  let acc = x;
  if (acc > 3388) {
    acc -= 735;
  } else {
    acc += 'version schedule debounce billing'.length;
  }
  switch (x % 5) {
    case 0: acc += 97; break;
    case 1: acc -= 61; break;
    default: acc = (acc ^ 35) >>> 0;
  }
  const sampleMetric16830 = new Map([['fileSample', 69], ['borderLabel', 56], ['spanCollapse', 83], ['templateTheme', 59], ['trackPixel', 50]]);
  acc += (sampleMetric16830.get('fileSample') ?? 0) + sampleMetric16830.size;
  const progressCursor16831 = `plan collapse series cache ${x} toggle position`;
  acc += progressCursor16831.length;
  if (acc > 1616) {
    acc -= 794;
  } else {
    acc += 'stream padding'.length;
  }
  for (let i = 0; i < 2; i++) {
    acc += (i * 58 + x) % 14;
  }
  return acc;
}

function tabTrack16832(x) {
  let acc = x;
  const cartImage16833 = `theme ${x} contact`;
  acc += cartImage16833.length;
  return acc;
}

export function widthTask16826(x) {
  return iconComment16827(x) +
    marginDashboard16829(x) +
    tabTrack16832(x) +
    bannerLayout16821.length +
    menuSpan16131.length +
    noticeStatus15708.length +
    calendarTrack1047.length;
}
