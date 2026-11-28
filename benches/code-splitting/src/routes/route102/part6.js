import { codeError20554 } from './part7.js';
import { noticeActive19415 } from '../../features/area8/m17.js';
import { displayThread19180 } from '../../features/area8/m2.js';
import { chartCart19225 } from '../../features/area8/m6.js';
import { tabCategory672 } from '../../common/0/m6.js';

function rowImage20560(x) {
  let acc = x;
  const taskSearch20561 = `template trend sheet ${x} loader param request`;
  acc += taskSearch20561.length;
  try {
    acc += JSON.parse('{"display": 831}').expand ?? 3;
  } catch {
    acc -= 1;
  }
  if (acc > 4809) {
    acc -= 485;
  } else {
    acc += 'tab point cursor'.length;
  }
  const queryComment20562 = `scale template cell search tab ${x} toggle account`;
  acc += queryComment20562.length;
  const dashboardFeature20563 = `customer merge notice ${x} batch contact badge order`;
  acc += dashboardFeature20563.length;
  for (let i = 0; i < 4; i++) {
    acc += (i * 42 + x) % 26;
  }
  const toggleVersion20564 = (x * 19 + 871) % 293;
  acc += toggleVersion20564 > 38 ? toggleVersion20564 - 34 : toggleVersion20564;
  const shiftLookup20565 = { title: 'share input', confirm: 'document', size: 43, enabled: false };
  acc += shiftLookup20565.title.length + (shiftLookup20565.enabled ? shiftLookup20565.size : 2);
  return acc;
}

function buttonDetail20566(x) {
  let acc = x;
  if (acc > 1151) {
    acc -= 85;
  } else {
    acc += 'token role path'.length;
  }
  switch (x % 5) {
    case 0: acc += 77; break;
    case 1: acc -= 41; break;
    default: acc = (acc ^ 75) >>> 0;
  }
  const buttonPeriod20567 = new Map([['accountChild', 46], ['optionTask', 83], ['entryNotice', 93], ['customerSeries', 85], ['iconParam', 19]]);
  acc += (buttonPeriod20567.get('accountChild') ?? 0) + buttonPeriod20567.size;
  return acc;
}

export function displayDialog20559(x) {
  return rowImage20560(x) +
    buttonDetail20566(x) +
    codeError20554.length +
    noticeActive19415.length +
    displayThread19180.length +
    chartCart19225.length +
    tabCategory672.length;
}
