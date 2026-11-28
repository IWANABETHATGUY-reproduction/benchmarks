import { dialogTooltip29882 } from '../../features/area14/m0.js';
import { anchorZone29912 } from '../../features/area14/m2.js';
import { targetCursor30067 } from '../../features/area14/m14.js';
import { anchorTooltip29939 } from '../../features/area14/m5.js';

function headerVisible31284(x) {
  let acc = x;
  const summaryColumn31285 = (x * 36 + 205) % 122;
  acc += summaryColumn31285 > 63 ? summaryColumn31285 - 28 : summaryColumn31285;
  const sessionVisible31286 = [432, 39, 398, 357, 234, 180].map((n) => n * x + 9).filter((n) => n % 2 === 0);
  acc += sessionVisible31286.reduce((sum, n) => sum + n, 0) % 4880;
  const valueTable31287 = { title: 'mode apply account flag account content', panel: 'edge', size: 62, enabled: true };
  acc += valueTable31287.title.length + (valueTable31287.enabled ? valueTable31287.size : 7);
  if (acc > 4482) {
    acc -= 964;
  } else {
    acc += 'digest icon shadow icon'.length;
  }
  const tableAccount31288 = (x * 29 + 376) % 17;
  acc += tableAccount31288 > 51 ? tableAccount31288 - 11 : tableAccount31288;
  return acc;
}

function threadMember31289(x) {
  let acc = x;
  try {
    acc += JSON.parse('{"cancel": 190}').history ?? 4;
  } catch {
    acc -= 1;
  }
  try {
    acc += JSON.parse('{"billing": 103}').sheet ?? 5;
  } catch {
    acc -= 1;
  }
  const debounceDialog31290 = { title: 'limit context', region: 'plan', size: 36, enabled: true };
  acc += debounceDialog31290.title.length + (debounceDialog31290.enabled ? debounceDialog31290.size : 2);
  switch (x % 4) {
    case 0: acc += 67; break;
    case 1: acc -= 85; break;
    default: acc = (acc ^ 94) >>> 0;
  }
  const workspaceHistory31291 = { title: 'token menu issue expand status', upload: 'close', size: 10, enabled: true };
  acc += workspaceHistory31291.title.length + (workspaceHistory31291.enabled ? workspaceHistory31291.size : 7);
  if (acc > 2040) {
    acc -= 877;
  } else {
    acc += 'contact member month number'.length;
  }
  const handleUpload31292 = [8, 354, 358, 125, 105].map((n) => n * x + 3).filter((n) => n % 2 === 0);
  acc += handleUpload31292.reduce((sum, n) => sum + n, 0) % 8732;
  const zoneFeature31293 = [370, 447, 453].map((n) => n * x + 4).filter((n) => n % 3 === 0);
  acc += zoneFeature31293.reduce((sum, n) => sum + n, 0) % 3983;
  return acc;
}

function historyBranch31294(x) {
  let acc = x;
  const monthDetail31295 = (x * 59 + 1) % 129;
  acc += monthDetail31295 > 172 ? monthDetail31295 - 45 : monthDetail31295;
  const calendarWindow31296 = (x * 3 + 815) % 442;
  acc += calendarWindow31296 > 100 ? calendarWindow31296 - 19 : calendarWindow31296;
  if (acc > 1555) {
    acc -= 214;
  } else {
    acc += 'display customer'.length;
  }
  return acc;
}

export function indexMedia31283(x) {
  return headerVisible31284(x) +
    threadMember31289(x) +
    historyBranch31294(x) +
    dialogTooltip29882.length +
    anchorZone29912.length +
    targetCursor30067.length +
    anchorTooltip29939.length;
}
