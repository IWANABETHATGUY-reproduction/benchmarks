import { linkDrawer27531 } from './part1.js';
import { searchMessage26567 } from '../../features/area12/m8.js';
import { activeRule26837 } from '../../features/area12/m25.js';
import { linkDisplay26680 } from '../../features/area12/m14.js';
import { batchTeam26461 } from '../../features/area12/m3.js';
import { heightResult1431 } from '../../common/1/m59.js';

class FormatPage27553 {
  constructor(x) {
    this.x = x;
  }
  tableSetting() {
    const x = this.x;
    let acc = x;
    for (let i = 0; i < 4; i++) {
    acc += (i * 37 + x) % 19;
  }
    if (acc > 714) {
    acc -= 391;
  } else {
    acc += 'row caption'.length;
  }
    acc += this.scoreFile();
    acc += this.streamVisible();
    return acc;
  }
  scoreFile() {
    const x = this.x;
    let acc = x;
    switch (x % 3) {
    case 0: acc += 25; break;
    case 1: acc -= 95; break;
    default: acc = (acc ^ 188) >>> 0;
  }
    const cardEntry27554 = (x * 10 + 412) % 168;
  acc += cardEntry27554 > 12 ? cardEntry27554 - 22 : cardEntry27554;
    return acc;
  }
  streamVisible() {
    const x = this.x;
    let acc = x;
    if (acc > 804) {
    acc -= 960;
  } else {
    acc += 'style'.length;
  }
    const storeFormat27555 = (x * 68 + 800) % 274;
  acc += storeFormat27555 > 122 ? storeFormat27555 - 12 : storeFormat27555;
    return acc;
  }
}

function memberSort27556(x) {
  let acc = x;
  const commitValue27557 = { title: 'cache step section parent editor plan', model: 'plan', size: 29, enabled: true };
  acc += commitValue27557.title.length + (commitValue27557.enabled ? commitValue27557.size : 2);
  const pointColor27558 = `row anchor entry style ${x} offset version page result`;
  acc += pointColor27558.length;
  const scheduleFrame27559 = (x * 9 + 351) % 334;
  acc += scheduleFrame27559 > 20 ? scheduleFrame27559 - 24 : scheduleFrame27559;
  return acc;
}

class PageSchedule27560 {
  constructor(x) {
    this.x = x;
  }
  sectionDetail() {
    const x = this.x;
    let acc = x;
    switch (x % 4) {
    case 0: acc += 37; break;
    case 1: acc -= 43; break;
    default: acc = (acc ^ 222) >>> 0;
  }
    for (let i = 0; i < 3; i++) {
    acc += (i * 15 + x) % 10;
  }
    acc += this.trackBilling();
    return acc;
  }
  trackBilling() {
    const x = this.x;
    let acc = x;
    const offsetEvent27561 = `frame dialog ${x} feature query series edge`;
  acc += offsetEvent27561.length;
    switch (x % 4) {
    case 0: acc += 55; break;
    case 1: acc -= 1; break;
    default: acc = (acc ^ 187) >>> 0;
  }
    return acc;
  }
}

export function customerFilter27552(x) {
  return new FormatPage27553(x).tableSetting() +
    memberSort27556(x) +
    new PageSchedule27560(x).sectionDetail() +
    linkDrawer27531.length +
    searchMessage26567.length +
    activeRule26837.length +
    linkDisplay26680.length +
    batchTeam26461.length +
    heightResult1431.length;
}
