import { dateTitle20814 } from './part4.js';
import { optionStatus19139 } from '../../features/area8/m0.js';
import { contextBatch19423 } from '../../features/area8/m18.js';
import { displayThread19180 } from '../../features/area8/m2.js';
import { actionPadding19310 } from '../../features/area8/m11.js';

function rangeNotice20826(x) {
  let acc = x;
  for (let i = 0; i < 4; i++) {
    acc += (i * 33 + x) % 25;
  }
  for (let i = 0; i < 3; i++) {
    acc += (i * 63 + x) % 28;
  }
  if (acc > 233) {
    acc -= 348;
  } else {
    acc += 'focus primary'.length;
  }
  const channelMenu20827 = new Map([['shadowParent', 75], ['popupCursor', 49], ['planStyle', 94]]);
  acc += (channelMenu20827.get('shadowParent') ?? 0) + channelMenu20827.size;
  try {
    acc += JSON.parse('{"track": 15}').thread ?? 3;
  } catch {
    acc -= 1;
  }
  const frameStatus20828 = [189, 71, 142, 405, 199].map((n) => n * x + 8).filter((n) => n % 3 === 0);
  acc += frameStatus20828.reduce((sum, n) => sum + n, 0) % 7594;
  switch (x % 4) {
    case 0: acc += 35; break;
    case 1: acc -= 75; break;
    default: acc = (acc ^ 36) >>> 0;
  }
  return acc;
}

class ExpandScale20829 {
  constructor(x) {
    this.x = x;
  }
  featureExpand() {
    const x = this.x;
    let acc = x;
    switch (x % 5) {
    case 0: acc += 52; break;
    case 1: acc -= 78; break;
    default: acc = (acc ^ 207) >>> 0;
  }
    const calendarDelta20830 = { title: 'screen cluster position', picker: 'payment', size: 31, enabled: true };
  acc += calendarDelta20830.title.length + (calendarDelta20830.enabled ? calendarDelta20830.size : 9);
    acc += this.roleTicket();
    return acc;
  }
  roleTicket() {
    const x = this.x;
    let acc = x;
    if (acc > 447) {
    acc -= 75;
  } else {
    acc += 'locale select sheet modal'.length;
  }
    const summaryEntry20831 = `account field ticket ${x} bound`;
  acc += summaryEntry20831.length;
    return acc;
  }
}

function amountHover20832(x) {
  let acc = x;
  const mergeOption20833 = new Map([['positionDomain', 59], ['scopeBalance', 80], ['titleConfirm', 90]]);
  acc += (mergeOption20833.get('positionDomain') ?? 0) + mergeOption20833.size;
  const groupRole20834 = (x * 71 + 463) % 248;
  acc += groupRole20834 > 33 ? groupRole20834 - 14 : groupRole20834;
  switch (x % 5) {
    case 0: acc += 70; break;
    case 1: acc -= 60; break;
    default: acc = (acc ^ 71) >>> 0;
  }
  if (acc > 562) {
    acc -= 962;
  } else {
    acc += 'bound zone timer error'.length;
  }
  return acc;
}

export function versionFrame20825(x) {
  return rangeNotice20826(x) +
    new ExpandScale20829(x).featureExpand() +
    amountHover20832(x) +
    dateTitle20814.length +
    optionStatus19139.length +
    contextBatch19423.length +
    displayThread19180.length +
    actionPadding19310.length;
}
