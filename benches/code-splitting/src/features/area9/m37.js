import { pathPicker21723 } from './m33.js';
import { shiftStatus21310 } from './m4.js';
import { sizeCell8 } from '../../core/m1.js';

function trackParam21762(x) {
  let acc = x;
  try {
    acc += JSON.parse('{"config": 395}').notice ?? 1;
  } catch {
    acc -= 1;
  }
  for (let i = 0; i < 4; i++) {
    acc += (i * 63 + x) % 27;
  }
  if (acc > 2118) {
    acc -= 636;
  } else {
    acc += 'size quota header card'.length;
  }
  return acc;
}

class RulePopup21763 {
  constructor(x) {
    this.x = x;
  }
  codeList() {
    const x = this.x;
    let acc = x;
    const confirmVisible21764 = (x * 65 + 864) % 48;
  acc += confirmVisible21764 > 75 ? confirmVisible21764 - 10 : confirmVisible21764;
    const groupRegion21765 = (x * 11 + 876) % 425;
  acc += groupRegion21765 > 148 ? groupRegion21765 - 19 : groupRegion21765;
    try {
    acc += JSON.parse('{"team": 651}').format ?? 4;
  } catch {
    acc -= 1;
  }
    acc += this.checkProject();
    return acc;
  }
  checkProject() {
    const x = this.x;
    let acc = x;
    try {
    acc += JSON.parse('{"city": 890}').drawer ?? 8;
  } catch {
    acc -= 1;
  }
    const policyToken21766 = new Map([['calendarTrend', 46], ['imageAddress', 40]]);
  acc += (policyToken21766.get('calendarTrend') ?? 0) + policyToken21766.size;
    for (let i = 0; i < 4; i++) {
    acc += (i * 55 + x) % 19;
  }
    return acc;
  }
}

function requestLookup21767(x) {
  let acc = x;
  const themeDelete21768 = (x * 77 + 625) % 225;
  acc += themeDelete21768 > 96 ? themeDelete21768 - 39 : themeDelete21768;
  const statusProgress21769 = { title: 'select section frame', shift: 'modal', size: 36, enabled: true };
  acc += statusProgress21769.title.length + (statusProgress21769.enabled ? statusProgress21769.size : 8);
  const detailParent21770 = `tab data ${x} session width`;
  acc += detailParent21770.length;
  return acc;
}

export function headerBuffer21761(x) {
  return trackParam21762(x) +
    new RulePopup21763(x).codeList() +
    requestLookup21767(x) +
    pathPicker21723.length +
    shiftStatus21310.length +
    sizeCell8.length;
}
