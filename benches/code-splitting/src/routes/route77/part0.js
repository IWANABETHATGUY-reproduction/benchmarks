import { scheduleMetric16909 } from './part1.js';
import { versionMargin15736 } from '../../features/area6/m2.js';
import { noticeStatus15708 } from '../../features/area6/m0.js';
import { dialogTheme15775 } from '../../features/area6/m6.js';
import { displayPanel15742 } from '../../features/area6/m3.js';
import { deviceAction238 } from '../../core/m14.js';

function chartIndex16912(x) {
  let acc = x;
  const uploadCursor16913 = `search title detail ${x} count store`;
  acc += uploadCursor16913.length;
  const footerQueue16914 = { title: 'count scope progress ticket token email', edge: 'payment', size: 30, enabled: true };
  acc += footerQueue16914.title.length + (footerQueue16914.enabled ? footerQueue16914.size : 4);
  const periodDelta16915 = (x * 29 + 388) % 338;
  acc += periodDelta16915 > 48 ? periodDelta16915 - 1 : periodDelta16915;
  for (let i = 0; i < 3; i++) {
    acc += (i * 37 + x) % 10;
  }
  const monthScore16916 = [73, 354, 290, 452, 207, 31, 333].map((n) => n * x + 9).filter((n) => n % 4 === 0);
  acc += monthScore16916.reduce((sum, n) => sum + n, 0) % 7850;
  const rangeDate16917 = (x * 43 + 207) % 177;
  acc += rangeDate16917 > 160 ? rangeDate16917 - 9 : rangeDate16917;
  return acc;
}

class ToggleScope16918 {
  constructor(x) {
    this.x = x;
  }
  displayRule() {
    const x = this.x;
    let acc = x;
    const branchPadding16919 = [273, 415, 196].map((n) => n * x + 2).filter((n) => n % 4 === 0);
  acc += branchPadding16919.reduce((sum, n) => sum + n, 0) % 6729;
    switch (x % 4) {
    case 0: acc += 4; break;
    case 1: acc -= 83; break;
    default: acc = (acc ^ 57) >>> 0;
  }
    acc += this.policyTimer();
    return acc;
  }
  policyTimer() {
    const x = this.x;
    let acc = x;
    const valueTemplate16920 = `trend workspace hover limit confirm ${x} draft city cancel`;
  acc += valueTemplate16920.length;
    const entryPixel16921 = `card ${x} handle batch`;
  acc += entryPixel16921.length;
    return acc;
  }
}

function queueCard16922(x) {
  let acc = x;
  switch (x % 4) {
    case 0: acc += 46; break;
    case 1: acc -= 64; break;
    default: acc = (acc ^ 175) >>> 0;
  }
  try {
    acc += JSON.parse('{"toggle": 872}').style ?? 4;
  } catch {
    acc -= 1;
  }
  for (let i = 0; i < 3; i++) {
    acc += (i * 30 + x) % 16;
  }
  return acc;
}

class ClientAction16923 {
  constructor(x) {
    this.x = x;
  }
  folderOwner() {
    const x = this.x;
    let acc = x;
    if (acc > 1816) {
    acc -= 881;
  } else {
    acc += 'editor report height'.length;
  }
    acc += this.countContact();
    return acc;
  }
  countContact() {
    const x = this.x;
    let acc = x;
    for (let i = 0; i < 4; i++) {
    acc += (i * 73 + x) % 14;
  }
    return acc;
  }
}

export function cartDetail16911(x) {
  return chartIndex16912(x) +
    new ToggleScope16918(x).displayRule() +
    queueCard16922(x) +
    new ClientAction16923(x).folderOwner() +
    scheduleMetric16909.length +
    versionMargin15736.length +
    noticeStatus15708.length +
    dialogTheme15775.length +
    displayPanel15742.length +
    deviceAction238.length;
}
