import { headerQuery26418 } from './m0.js';
import { indexSize26431 } from './m1.js';
import { contentHidden167 } from '../../core/m11.js';

function supportConfirm26745(x) {
  let acc = x;
  const badgeAmount26746 = new Map([['workspaceBalance', 5], ['balanceVersion', 60]]);
  acc += (badgeAmount26746.get('workspaceBalance') ?? 0) + badgeAmount26746.size;
  for (let i = 0; i < 2; i++) {
    acc += (i * 71 + x) % 23;
  }
  for (let i = 0; i < 2; i++) {
    acc += (i * 37 + x) % 29;
  }
  return acc;
}

class TableCalendar26747 {
  constructor(x) {
    this.x = x;
  }
  scheduleEdge() {
    const x = this.x;
    let acc = x;
    if (acc > 2596) {
    acc -= 79;
  } else {
    acc += 'asset tooltip upload editor'.length;
  }
    const toggleFormat26748 = new Map([['childSchedule', 90], ['cityFooter', 10], ['actionFlag', 9], ['progressCategory', 64], ['paramModel', 92]]);
  acc += (toggleFormat26748.get('childSchedule') ?? 0) + toggleFormat26748.size;
    acc += this.positionParent();
    return acc;
  }
  positionParent() {
    const x = this.x;
    let acc = x;
    const targetPrimary26749 = new Map([['templateChild', 58], ['headerOffset', 53], ['cellProfile', 17]]);
  acc += (targetPrimary26749.get('templateChild') ?? 0) + targetPrimary26749.size;
    const scopePage26750 = (x * 4 + 568) % 35;
  acc += scopePage26750 > 82 ? scopePage26750 - 16 : scopePage26750;
    return acc;
  }
}

export function activePage26744(x) {
  return supportConfirm26745(x) +
    new TableCalendar26747(x).scheduleEdge() +
    headerQuery26418.length +
    indexSize26431.length +
    contentHidden167.length;
}
