import { fromEvent as rxFromEvent, map as rxMap } from 'rxjs';
import { optionStatus19139 } from './m0.js';
import { blockIssue19187 } from './m3.js';
import { sizeCell8 } from '../../core/m1.js';
import { dateLocale1025 } from '../../common/0/m29.js';

class FieldReport19201 {
  constructor(x) {
    this.x = x;
  }
  iconIcon() {
    const x = this.x;
    let acc = x;
    const modalDisplay19202 = new Map([['taskData', 24], ['ruleLabel', 95], ['documentCategory', 81]]);
  acc += (modalDisplay19202.get('taskData') ?? 0) + modalDisplay19202.size;
    const deviceLabel19203 = (x * 43 + 685) % 184;
  acc += deviceLabel19203 > 199 ? deviceLabel19203 - 44 : deviceLabel19203;
    try {
    acc += JSON.parse('{"delete": 474}').version ?? 3;
  } catch {
    acc -= 1;
  }
    acc += this.reviewLayout();
    acc += this.footerUpdate();
    return acc;
  }
  reviewLayout() {
    const x = this.x;
    let acc = x;
    const panelOption19204 = `data ${x} footer cell table delta display`;
  acc += panelOption19204.length;
    const deviceDelta19205 = (x * 5 + 798) % 446;
  acc += deviceDelta19205 > 69 ? deviceDelta19205 - 7 : deviceDelta19205;
    try {
    acc += JSON.parse('{"shift": 605}').param ?? 3;
  } catch {
    acc -= 1;
  }
    return acc;
  }
  footerUpdate() {
    const x = this.x;
    let acc = x;
    switch (x % 4) {
    case 0: acc += 15; break;
    case 1: acc -= 22; break;
    default: acc = (acc ^ 87) >>> 0;
  }
    const tagQuery19206 = `editor visible drawer ${x} event active span feature`;
  acc += tagQuery19206.length;
    if (acc > 898) {
    acc -= 234;
  } else {
    acc += 'range'.length;
  }
    return acc;
  }
}

function projectProject19207(x) {
  let acc = x;
  const priceVendor19208 = new Map([['panelDocument', 95], ['titleDocument', 77]]);
  acc += (priceVendor19208.get('panelDocument') ?? 0) + priceVendor19208.size;
  try {
    acc += JSON.parse('{"focus": 844}').progress ?? 6;
  } catch {
    acc -= 1;
  }
  const listSource19209 = `model ${x} workspace lookup`;
  acc += listSource19209.length;
  for (let i = 0; i < 4; i++) {
    acc += (i * 62 + x) % 27;
  }
  const featureDebounce19210 = `history metric header modal upload ${x} point tab close route entry`;
  acc += featureDebounce19210.length;
  const totalThread19211 = `commit footer mode ${x} commit section`;
  acc += totalThread19211.length;
  return acc;
}

function contactPayment19212(x) {
  let acc = x;
  switch (x % 4) {
    case 0: acc += 40; break;
    case 1: acc -= 29; break;
    default: acc = (acc ^ 141) >>> 0;
  }
  return acc;
}

export function valueCode19200(x) {
  return new FieldReport19201(x).iconIcon() +
    projectProject19207(x) +
    contactPayment19212(x) +
    rxFromEvent.length +
    rxMap.length +
    optionStatus19139.length +
    blockIssue19187.length +
    sizeCell8.length +
    dateLocale1025.length;
}
