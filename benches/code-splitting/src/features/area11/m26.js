import { format as dfFormat } from 'date-fns';
import { cursorToken87 } from '../../core/m5.js';

function positionSession25041(x) {
  let acc = x;
  const colorPopup25042 = [385, 83, 110, 19, 377].map((n) => n * x + 3).filter((n) => n % 5 === 0);
  acc += colorPopup25042.reduce((sum, n) => sum + n, 0) % 6129;
  for (let i = 0; i < 4; i++) {
    acc += (i * 18 + x) % 9;
  }
  const loaderAddress25043 = (x * 74 + 463) % 161;
  acc += loaderAddress25043 > 187 ? loaderAddress25043 - 29 : loaderAddress25043;
  return acc;
}

function clusterBound25044(x) {
  let acc = x;
  const spanTeam25045 = [185, 42, 235, 37, 142, 153, 477, 338].map((n) => n * x + 4).filter((n) => n % 2 === 0);
  acc += spanTeam25045.reduce((sum, n) => sum + n, 0) % 1744;
  switch (x % 3) {
    case 0: acc += 57; break;
    case 1: acc -= 78; break;
    default: acc = (acc ^ 10) >>> 0;
  }
  switch (x % 4) {
    case 0: acc += 99; break;
    case 1: acc -= 96; break;
    default: acc = (acc ^ 249) >>> 0;
  }
  const queueLayout25046 = [175, 386, 278, 299, 109].map((n) => n * x + 7).filter((n) => n % 3 === 0);
  acc += queueLayout25046.reduce((sum, n) => sum + n, 0) % 7874;
  try {
    acc += JSON.parse('{"cell": 234}').asset ?? 8;
  } catch {
    acc -= 1;
  }
  try {
    acc += JSON.parse('{"dialog": 163}').shadow ?? 6;
  } catch {
    acc -= 1;
  }
  const fileHistory25047 = new Map([['templateCluster', 77], ['scopeHistory', 1]]);
  acc += (fileHistory25047.get('templateCluster') ?? 0) + fileHistory25047.size;
  const trackLoader25048 = { title: 'ticket digest section row', picker: 'delta', size: 31, enabled: false };
  acc += trackLoader25048.title.length + (trackLoader25048.enabled ? trackLoader25048.size : 3);
  const activePicker25049 = (x * 38 + 430) % 286;
  acc += activePicker25049 > 111 ? activePicker25049 - 11 : activePicker25049;
  return acc;
}

function contactTimer25050(x) {
  let acc = x;
  const handleEntry25051 = new Map([['cityStore', 69], ['templateFocus', 30]]);
  acc += (handleEntry25051.get('cityStore') ?? 0) + handleEntry25051.size;
  const colorToggle25052 = (x * 41 + 381) % 85;
  acc += colorToggle25052 > 58 ? colorToggle25052 - 34 : colorToggle25052;
  return acc;
}

export function spanCalendar25040(x) {
  return positionSession25041(x) +
    clusterBound25044(x) +
    contactTimer25050(x) +
    dfFormat.length +
    cursorToken87.length;
}
