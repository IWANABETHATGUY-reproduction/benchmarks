import { merge as rxMerge } from 'rxjs';
import { sizeCell8 } from '../../core/m1.js';

class ScreenPixel28823 {
  constructor(x) {
    this.x = x;
  }
  cellClient() {
    const x = this.x;
    let acc = x;
    switch (x % 5) {
    case 0: acc += 79; break;
    case 1: acc -= 86; break;
    default: acc = (acc ^ 100) >>> 0;
  }
    try {
    acc += JSON.parse('{"policy": 219}').visible ?? 9;
  } catch {
    acc -= 1;
  }
    acc += this.selectTab();
    return acc;
  }
  selectTab() {
    const x = this.x;
    let acc = x;
    switch (x % 3) {
    case 0: acc += 55; break;
    case 1: acc -= 15; break;
    default: acc = (acc ^ 169) >>> 0;
  }
    if (acc > 3801) {
    acc -= 655;
  } else {
    acc += 'cancel task'.length;
  }
    return acc;
  }
}

function commentZone28824(x) {
  let acc = x;
  const timerSheet28825 = new Map([['exportTrack', 51], ['commentContent', 90], ['storeBranch', 61], ['tooltipScope', 44]]);
  acc += (timerSheet28825.get('exportTrack') ?? 0) + timerSheet28825.size;
  const shadowDocument28826 = (x * 7 + 107) % 57;
  acc += shadowDocument28826 > 184 ? shadowDocument28826 - 18 : shadowDocument28826;
  const rangePath28827 = `channel hidden rate ${x} cluster team contact`;
  acc += rangePath28827.length;
  if (acc > 1617) {
    acc -= 188;
  } else {
    acc += 'file'.length;
  }
  return acc;
}

function projectPolicy28828(x) {
  let acc = x;
  const tooltipContext28829 = `height ${x} stream link store panel select`;
  acc += tooltipContext28829.length;
  const amountScale28830 = (x * 14 + 319) % 371;
  acc += amountScale28830 > 58 ? amountScale28830 - 12 : amountScale28830;
  const hoverBorder28831 = `timer ${x} chart`;
  acc += hoverBorder28831.length;
  const domainBadge28832 = `frame ${x} merge display`;
  acc += domainBadge28832.length;
  return acc;
}

function templateCard28833(x) {
  let acc = x;
  const settingImage28834 = new Map([['indexUpload', 70], ['reportIssue', 49], ['groupTarget', 15], ['billingZone', 54]]);
  acc += (settingImage28834.get('indexUpload') ?? 0) + settingImage28834.size;
  const reviewLink28835 = [367, 354, 387, 475].map((n) => n * x + 4).filter((n) => n % 5 === 0);
  acc += reviewLink28835.reduce((sum, n) => sum + n, 0) % 9328;
  try {
    acc += JSON.parse('{"pixel": 808}').media ?? 8;
  } catch {
    acc -= 1;
  }
  for (let i = 0; i < 4; i++) {
    acc += (i * 40 + x) % 25;
  }
  const trackMonth28836 = `file request export frame ${x} offset height group record task`;
  acc += trackMonth28836.length;
  return acc;
}

export function linkWindow28822(x) {
  return new ScreenPixel28823(x).cellClient() +
    commentZone28824(x) +
    projectPolicy28828(x) +
    templateCard28833(x) +
    rxMerge.length +
    sizeCell8.length;
}
