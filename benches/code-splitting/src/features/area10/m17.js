import { searchNotice22856 } from './m3.js';
import { optionEdge69 } from '../../core/m4.js';

function pageFrame23108(x) {
  let acc = x;
  const cacheDialog23109 = `project size menu ${x} screen dialog table invoice`;
  acc += cacheDialog23109.length;
  const borderIndex23110 = new Map([['calendarCursor', 65], ['sheetAccount', 68], ['scaleNumber', 94], ['zoneMenu', 50], ['monthAddress', 28]]);
  acc += (borderIndex23110.get('calendarCursor') ?? 0) + borderIndex23110.size;
  if (acc > 1051) {
    acc -= 532;
  } else {
    acc += 'delete payment branch amount'.length;
  }
  const commentTemplate23111 = `order template banner contact ${x} issue button drawer`;
  acc += commentTemplate23111.length;
  const positionAnchor23112 = new Map([['shiftDate', 77], ['rangeBlock', 79], ['deltaMode', 68], ['issueProgress', 48]]);
  acc += (positionAnchor23112.get('shiftDate') ?? 0) + positionAnchor23112.size;
  const monthSection23113 = `visible team report focus ${x} digest status position`;
  acc += monthSection23113.length;
  for (let i = 0; i < 3; i++) {
    acc += (i * 44 + x) % 19;
  }
  const draftTitle23114 = (x * 75 + 432) % 372;
  acc += draftTitle23114 > 96 ? draftTitle23114 - 15 : draftTitle23114;
  return acc;
}

class RouteHeight23115 {
  constructor(x) {
    this.x = x;
  }
  teamReview() {
    const x = this.x;
    let acc = x;
    switch (x % 3) {
    case 0: acc += 96; break;
    case 1: acc -= 26; break;
    default: acc = (acc ^ 162) >>> 0;
  }
    if (acc > 2570) {
    acc -= 170;
  } else {
    acc += 'session'.length;
  }
    const workspaceParent23116 = new Map([['cancelAction', 43], ['threadHandle', 3]]);
  acc += (workspaceParent23116.get('cancelAction') ?? 0) + workspaceParent23116.size;
    acc += this.exportUpload();
    return acc;
  }
  exportUpload() {
    const x = this.x;
    let acc = x;
    const commentCustomer23117 = (x * 28 + 619) % 108;
  acc += commentCustomer23117 > 198 ? commentCustomer23117 - 16 : commentCustomer23117;
    try {
    acc += JSON.parse('{"screen": 891}').source ?? 5;
  } catch {
    acc -= 1;
  }
    if (acc > 1884) {
    acc -= 226;
  } else {
    acc += 'marker height'.length;
  }
    return acc;
  }
}

function digestComment23118(x) {
  let acc = x;
  try {
    acc += JSON.parse('{"option": 17}').context ?? 3;
  } catch {
    acc -= 1;
  }
  return acc;
}

export function selectZone23107(x) {
  return pageFrame23108(x) +
    new RouteHeight23115(x).teamReview() +
    digestComment23118(x) +
    searchNotice22856.length +
    optionEdge69.length;
}
