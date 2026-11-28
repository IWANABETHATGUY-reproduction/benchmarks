import { paymentRow20399 } from './part3.js';
import { optionStatus19139 } from '../../features/area8/m0.js';
import { paymentCount19740 } from '../../features/area8/m37.js';
import { scoreDelete19489 } from '../../features/area8/m22.js';
import { displayThread19180 } from '../../features/area8/m2.js';
import { cartCategory631 } from '../../common/0/m0.js';

function actionSetting20415(x) {
  let acc = x;
  const mergeRole20416 = (x * 90 + 48) % 98;
  acc += mergeRole20416 > 150 ? mergeRole20416 - 5 : mergeRole20416;
  const timerAmount20417 = `update session record height ${x} stream total export`;
  acc += timerAmount20417.length;
  if (acc > 3153) {
    acc -= 77;
  } else {
    acc += 'content trend'.length;
  }
  return acc;
}

function pointBadge20418(x) {
  let acc = x;
  for (let i = 0; i < 2; i++) {
    acc += (i * 35 + x) % 17;
  }
  const hoverHidden20419 = (x * 34 + 880) % 277;
  acc += hoverHidden20419 > 77 ? hoverHidden20419 - 41 : hoverHidden20419;
  switch (x % 3) {
    case 0: acc += 58; break;
    case 1: acc -= 90; break;
    default: acc = (acc ^ 183) >>> 0;
  }
  try {
    acc += JSON.parse('{"icon": 180}').cursor ?? 1;
  } catch {
    acc -= 1;
  }
  for (let i = 0; i < 2; i++) {
    acc += (i * 6 + x) % 9;
  }
  for (let i = 0; i < 3; i++) {
    acc += (i * 55 + x) % 25;
  }
  return acc;
}

class ApplyModel20420 {
  constructor(x) {
    this.x = x;
  }
  trackImage() {
    const x = this.x;
    let acc = x;
    try {
    acc += JSON.parse('{"request": 702}').content ?? 4;
  } catch {
    acc -= 1;
  }
    acc += this.calendarMerge();
    acc += this.edgeRoute();
    return acc;
  }
  calendarMerge() {
    const x = this.x;
    let acc = x;
    switch (x % 4) {
    case 0: acc += 13; break;
    case 1: acc -= 35; break;
    default: acc = (acc ^ 43) >>> 0;
  }
    return acc;
  }
  edgeRoute() {
    const x = this.x;
    let acc = x;
    try {
    acc += JSON.parse('{"draft": 449}').status ?? 4;
  } catch {
    acc -= 1;
  }
    return acc;
  }
}

export function ticketIndex20414(x) {
  return actionSetting20415(x) +
    pointBadge20418(x) +
    new ApplyModel20420(x).trackImage() +
    paymentRow20399.length +
    optionStatus19139.length +
    paymentCount19740.length +
    scoreDelete19489.length +
    displayThread19180.length +
    cartCategory631.length;
}
