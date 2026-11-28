import { titleApply11807 } from './part0.js';
import { optionEdge69 } from '../../core/m4.js';
import { routePosition332 } from '../../core/m20.js';

class EditorPath11812 {
  constructor(x) {
    this.x = x;
  }
  contactGroup() {
    const x = this.x;
    let acc = x;
    const offsetMessage11813 = { title: 'range template handle hidden lookup', link: 'invoice', size: 40, enabled: false };
  acc += offsetMessage11813.title.length + (offsetMessage11813.enabled ? offsetMessage11813.size : 4);
    const slotRequest11814 = (x * 6 + 20) % 189;
  acc += slotRequest11814 > 100 ? slotRequest11814 - 30 : slotRequest11814;
    try {
    acc += JSON.parse('{"slot": 454}').role ?? 9;
  } catch {
    acc -= 1;
  }
    acc += this.calendarDelete();
    acc += this.userSection();
    return acc;
  }
  calendarDelete() {
    const x = this.x;
    let acc = x;
    try {
    acc += JSON.parse('{"check": 697}').item ?? 8;
  } catch {
    acc -= 1;
  }
    const codeSummary11815 = { title: 'bound series history zone', delete: 'issue', size: 18, enabled: true };
  acc += codeSummary11815.title.length + (codeSummary11815.enabled ? codeSummary11815.size : 6);
    switch (x % 3) {
    case 0: acc += 51; break;
    case 1: acc -= 7; break;
    default: acc = (acc ^ 163) >>> 0;
  }
    return acc;
  }
  userSection() {
    const x = this.x;
    let acc = x;
    const monthSelect11816 = `marker month customer source ${x} input`;
  acc += monthSelect11816.length;
    const edgeOrder11817 = { title: 'shadow buffer', team: 'payment', size: 25, enabled: true };
  acc += edgeOrder11817.title.length + (edgeOrder11817.enabled ? edgeOrder11817.size : 6);
    const zoneMenu11818 = { title: 'limit path email', session: 'sample', size: 4, enabled: true };
  acc += zoneMenu11818.title.length + (zoneMenu11818.enabled ? zoneMenu11818.size : 1);
    return acc;
  }
}

function seriesParam11819(x) {
  let acc = x;
  for (let i = 0; i < 2; i++) {
    acc += (i * 22 + x) % 23;
  }
  return acc;
}

export function popupOption11811(x) {
  return new EditorPath11812(x).contactGroup() +
    seriesParam11819(x) +
    titleApply11807.length +
    optionEdge69.length +
    routePosition332.length;
}

export default function render(x) {
  return popupOption11811(x);
}
