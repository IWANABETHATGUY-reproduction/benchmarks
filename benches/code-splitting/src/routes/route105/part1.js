import { summarySchedule21021 } from './part2.js';
import { optionStatus19139 } from '../../features/area8/m0.js';
import { documentStep19598 } from '../../features/area8/m25.js';
import { chartCart19225 } from '../../features/area8/m6.js';
import { buttonUpdate653 } from '../../common/0/m3.js';

class CalendarAction21028 {
  constructor(x) {
    this.x = x;
  }
  buttonDate() {
    const x = this.x;
    let acc = x;
    const positionEditor21029 = (x * 27 + 248) % 413;
  acc += positionEditor21029 > 198 ? positionEditor21029 - 12 : positionEditor21029;
    const monthGroup21030 = (x * 91 + 325) % 121;
  acc += monthGroup21030 > 133 ? monthGroup21030 - 17 : monthGroup21030;
    for (let i = 0; i < 4; i++) {
    acc += (i * 76 + x) % 23;
  }
    const historyFrame21031 = (x * 22 + 2) % 363;
  acc += historyFrame21031 > 182 ? historyFrame21031 - 49 : historyFrame21031;
    try {
    acc += JSON.parse('{"count": 50}').label ?? 4;
  } catch {
    acc -= 1;
  }
    const badgeCollapse21032 = { title: 'entry option template sort locale icon', account: 'drawer', size: 54, enabled: true };
  acc += badgeCollapse21032.title.length + (badgeCollapse21032.enabled ? badgeCollapse21032.size : 5);
    const deletePicker21033 = new Map([['previewTitle', 76], ['ruleExport', 71]]);
  acc += (deletePicker21033.get('previewTitle') ?? 0) + deletePicker21033.size;
    return acc;
  }
}

function shareTeam21034(x) {
  let acc = x;
  const memberFilter21035 = `action position cancel button ${x} invoice update badge role model`;
  acc += memberFilter21035.length;
  try {
    acc += JSON.parse('{"payment": 624}').offset ?? 1;
  } catch {
    acc -= 1;
  }
  if (acc > 2950) {
    acc -= 305;
  } else {
    acc += 'error client'.length;
  }
  for (let i = 0; i < 4; i++) {
    acc += (i * 23 + x) % 8;
  }
  const popupStep21036 = { title: 'list stream path input', close: 'error', size: 40, enabled: true };
  acc += popupStep21036.title.length + (popupStep21036.enabled ? popupStep21036.size : 7);
  const bufferFooter21037 = (x * 27 + 733) % 331;
  acc += bufferFooter21037 > 139 ? bufferFooter21037 - 23 : bufferFooter21037;
  try {
    acc += JSON.parse('{"confirm": 680}').update ?? 6;
  } catch {
    acc -= 1;
  }
  const reviewTrend21038 = (x * 13 + 877) % 400;
  acc += reviewTrend21038 > 152 ? reviewTrend21038 - 20 : reviewTrend21038;
  switch (x % 5) {
    case 0: acc += 27; break;
    case 1: acc -= 76; break;
    default: acc = (acc ^ 169) >>> 0;
  }
  return acc;
}

class BranchBanner21039 {
  constructor(x) {
    this.x = x;
  }
  summaryFrame() {
    const x = this.x;
    let acc = x;
    for (let i = 0; i < 3; i++) {
    acc += (i * 25 + x) % 15;
  }
    acc += this.positionSpan();
    return acc;
  }
  positionSpan() {
    const x = this.x;
    let acc = x;
    const dateShift21040 = `model field rate point field ${x} document label session`;
  acc += dateShift21040.length;
    return acc;
  }
}

export function screenDialog21027(x) {
  return new CalendarAction21028(x).buttonDate() +
    shareTeam21034(x) +
    new BranchBanner21039(x).summaryFrame() +
    summarySchedule21021.length +
    optionStatus19139.length +
    documentStep19598.length +
    chartCart19225.length +
    buttonUpdate653.length;
}
