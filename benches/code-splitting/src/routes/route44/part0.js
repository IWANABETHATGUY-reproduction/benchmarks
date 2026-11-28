import { sizeProfile11997 } from './part1.js';
import { channelCache10590 } from '../../features/area3/m2.js';
import { selectMember11195 } from '../../features/area3/m38.js';
import { screenAnchor645 } from '../../common/0/m2.js';

function pendingCluster12002(x) {
  let acc = x;
  const emailColor12003 = new Map([['shadowMerge', 59], ['boundTimer', 43], ['numberSearch', 52], ['editorContact', 79], ['auditFocus', 65]]);
  acc += (emailColor12003.get('shadowMerge') ?? 0) + emailColor12003.size;
  try {
    acc += JSON.parse('{"cursor": 837}').close ?? 3;
  } catch {
    acc -= 1;
  }
  switch (x % 5) {
    case 0: acc += 30; break;
    case 1: acc -= 70; break;
    default: acc = (acc ^ 148) >>> 0;
  }
  const tooltipDisplay12004 = new Map([['timerAccount', 37], ['errorReport', 84], ['requestStep', 10], ['badgeBatch', 98]]);
  acc += (tooltipDisplay12004.get('timerAccount') ?? 0) + tooltipDisplay12004.size;
  for (let i = 0; i < 3; i++) {
    acc += (i * 26 + x) % 28;
  }
  switch (x % 5) {
    case 0: acc += 82; break;
    case 1: acc -= 3; break;
    default: acc = (acc ^ 2) >>> 0;
  }
  const calendarTarget12005 = (x * 9 + 187) % 342;
  acc += calendarTarget12005 > 150 ? calendarTarget12005 - 27 : calendarTarget12005;
  return acc;
}

export function optionView12001(x) {
  return pendingCluster12002(x) +
    sizeProfile11997.length +
    channelCache10590.length +
    selectMember11195.length +
    screenAnchor645.length;
}
