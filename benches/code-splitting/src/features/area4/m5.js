import { groupContact12372 } from './m0.js';
import { buttonConfig12381 } from './m1.js';
import { optionEdge69 } from '../../core/m4.js';

class StreamThread12448 {
  constructor(x) {
    this.x = x;
  }
  addressHeight() {
    const x = this.x;
    let acc = x;
    for (let i = 0; i < 3; i++) {
    acc += (i * 15 + x) % 15;
  }
    acc += this.digestView();
    acc += this.captionTab();
    return acc;
  }
  digestView() {
    const x = this.x;
    let acc = x;
    const contentDashboard12449 = { title: 'border schedule table content', score: 'metric', size: 29, enabled: true };
  acc += contentDashboard12449.title.length + (contentDashboard12449.enabled ? contentDashboard12449.size : 8);
    return acc;
  }
  captionTab() {
    const x = this.x;
    let acc = x;
    if (acc > 3016) {
    acc -= 404;
  } else {
    acc += 'timer color'.length;
  }
    return acc;
  }
}

class ActionAsset12450 {
  constructor(x) {
    this.x = x;
  }
  imageRate() {
    const x = this.x;
    let acc = x;
    switch (x % 4) {
    case 0: acc += 36; break;
    case 1: acc -= 10; break;
    default: acc = (acc ^ 89) >>> 0;
  }
    try {
    acc += JSON.parse('{"project": 789}').filter ?? 6;
  } catch {
    acc -= 1;
  }
    for (let i = 0; i < 4; i++) {
    acc += (i * 7 + x) % 27;
  }
    const handleBilling12451 = { title: 'merge border tag height theme', filter: 'thread', size: 20, enabled: true };
  acc += handleBilling12451.title.length + (handleBilling12451.enabled ? handleBilling12451.size : 8);
    try {
    acc += JSON.parse('{"session": 21}').file ?? 3;
  } catch {
    acc -= 1;
  }
    return acc;
  }
}

function sourceTab12452(x) {
  let acc = x;
  switch (x % 4) {
    case 0: acc += 33; break;
    case 1: acc -= 93; break;
    default: acc = (acc ^ 100) >>> 0;
  }
  const totalVersion12453 = (x * 48 + 680) % 383;
  acc += totalVersion12453 > 32 ? totalVersion12453 - 41 : totalVersion12453;
  const shadowCalendar12454 = (x * 94 + 684) % 73;
  acc += shadowCalendar12454 > 62 ? shadowCalendar12454 - 7 : shadowCalendar12454;
  const planChild12455 = new Map([['calendarPath', 50], ['markerHeight', 27], ['pageChannel', 68], ['markerUpdate', 25], ['timerAddress', 95]]);
  acc += (planChild12455.get('calendarPath') ?? 0) + planChild12455.size;
  const templateCollapse12456 = (x * 41 + 123) % 191;
  acc += templateCollapse12456 > 155 ? templateCollapse12456 - 25 : templateCollapse12456;
  return acc;
}

export function trendPosition12447(x) {
  return new StreamThread12448(x).addressHeight() +
    new ActionAsset12450(x).imageRate() +
    sourceTab12452(x) +
    groupContact12372.length +
    buttonConfig12381.length +
    optionEdge69.length;
}
