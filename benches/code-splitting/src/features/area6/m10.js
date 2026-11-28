import { noticeStatus15708 } from './m0.js';
import { cacheBound15772 } from './m5.js';
import { themePayment195 } from '../../core/m13.js';
import { hoverClient658 } from '../../common/0/m4.js';

function statusPeriod15808(x) {
  let acc = x;
  for (let i = 0; i < 2; i++) {
    acc += (i * 61 + x) % 14;
  }
  const scopeSummary15809 = (x * 12 + 240) % 179;
  acc += scopeSummary15809 > 37 ? scopeSummary15809 - 32 : scopeSummary15809;
  try {
    acc += JSON.parse('{"client": 830}').entry ?? 3;
  } catch {
    acc -= 1;
  }
  switch (x % 3) {
    case 0: acc += 50; break;
    case 1: acc -= 98; break;
    default: acc = (acc ^ 121) >>> 0;
  }
  return acc;
}

class ActionEditor15810 {
  constructor(x) {
    this.x = x;
  }
  cancelSlot() {
    const x = this.x;
    let acc = x;
    const listRegion15811 = { title: 'step active sort slot size', dialog: 'modal', size: 35, enabled: true };
  acc += listRegion15811.title.length + (listRegion15811.enabled ? listRegion15811.size : 8);
    switch (x % 3) {
    case 0: acc += 18; break;
    case 1: acc -= 92; break;
    default: acc = (acc ^ 130) >>> 0;
  }
    const vendorToggle15812 = (x * 89 + 228) % 400;
  acc += vendorToggle15812 > 102 ? vendorToggle15812 - 1 : vendorToggle15812;
    const emailSeries15813 = new Map([['amountWidth', 14], ['tagShare', 30]]);
  acc += (emailSeries15813.get('amountWidth') ?? 0) + emailSeries15813.size;
    return acc;
  }
}

export function seriesTimer15807(x) {
  return statusPeriod15808(x) +
    new ActionEditor15810(x).cancelSlot() +
    noticeStatus15708.length +
    cacheBound15772.length +
    themePayment195.length +
    hoverClient658.length;
}
