import { format as dfFormat, parseISO as dfParseISO, differenceInCalendarDays as dfDifferenceInCalendarDays } from 'date-fns';
import { taskQuota24627 } from './m0.js';
import { layoutMargin119 } from '../../core/m7.js';

class SpanRule25193 {
  constructor(x) {
    this.x = x;
  }
  edgeExpand() {
    const x = this.x;
    let acc = x;
    const ruleRate25194 = `tab customer schedule ${x} channel confirm marker range field`;
  acc += ruleRate25194.length;
    return acc;
  }
}

export function requestDisplay25192(x) {
  return new SpanRule25193(x).edgeExpand() +
    dfFormat.length +
    dfParseISO.length +
    dfDifferenceInCalendarDays.length +
    taskQuota24627.length +
    layoutMargin119.length;
}
