import { versionMargin15736 } from './m2.js';
import { cursorToken87 } from '../../core/m5.js';
import { calendarTrack1047 } from '../../common/0/m31.js';

class MessageEmail15915 {
  constructor(x) {
    this.x = x;
  }
  settingScale() {
    const x = this.x;
    let acc = x;
    switch (x % 5) {
    case 0: acc += 44; break;
    case 1: acc -= 95; break;
    default: acc = (acc ^ 64) >>> 0;
  }
    switch (x % 3) {
    case 0: acc += 9; break;
    case 1: acc -= 54; break;
    default: acc = (acc ^ 20) >>> 0;
  }
    if (acc > 531) {
    acc -= 464;
  } else {
    acc += 'sort target'.length;
  }
    const itemBranch15916 = new Map([['branchView', 75], ['contextTooltip', 99], ['toggleBranch', 25], ['roleCollapse', 46], ['slotHandle', 36]]);
  acc += (itemBranch15916.get('branchView') ?? 0) + itemBranch15916.size;
    return acc;
  }
}

class LocaleDelta15917 {
  constructor(x) {
    this.x = x;
  }
  childOrder() {
    const x = this.x;
    let acc = x;
    if (acc > 2634) {
    acc -= 909;
  } else {
    acc += 'member target'.length;
  }
    try {
    acc += JSON.parse('{"config": 35}').debounce ?? 1;
  } catch {
    acc -= 1;
  }
    try {
    acc += JSON.parse('{"owner": 67}').style ?? 6;
  } catch {
    acc -= 1;
  }
    const planMenu15918 = `view block ${x} cart track lookup cart`;
  acc += planMenu15918.length;
    const toggleDelete15919 = `collapse check account ${x} source payment mode limit`;
  acc += toggleDelete15919.length;
    const checkTimer15920 = new Map([['rangeActive', 91], ['commitPath', 2]]);
  acc += (checkTimer15920.get('rangeActive') ?? 0) + checkTimer15920.size;
    for (let i = 0; i < 4; i++) {
    acc += (i * 77 + x) % 29;
  }
    const draftAction15921 = [304, 132, 322, 404, 141, 413, 178, 443].map((n) => n * x + 3).filter((n) => n % 4 === 0);
  acc += draftAction15921.reduce((sum, n) => sum + n, 0) % 3193;
    return acc;
  }
}

export function balanceFeature15914(x) {
  return new MessageEmail15915(x).settingScale() +
    new LocaleDelta15917(x).childOrder() +
    versionMargin15736.length +
    cursorToken87.length +
    calendarTrack1047.length;
}
