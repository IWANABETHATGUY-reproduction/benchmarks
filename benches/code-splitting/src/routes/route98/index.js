import { slotTicket20122 } from './part0.js';
import { expandFeature24 } from '../../core/m2.js';

class DashboardEntry20132 {
  constructor(x) {
    this.x = x;
  }
  confirmQuery() {
    const x = this.x;
    let acc = x;
    const activeHeader20133 = new Map([['contentButton', 59], ['visibleProgress', 9], ['itemTooltip', 28]]);
  acc += (activeHeader20133.get('contentButton') ?? 0) + activeHeader20133.size;
    for (let i = 0; i < 3; i++) {
    acc += (i * 11 + x) % 11;
  }
    try {
    acc += JSON.parse('{"domain": 157}').target ?? 3;
  } catch {
    acc -= 1;
  }
    acc += this.commentParam();
    return acc;
  }
  commentParam() {
    const x = this.x;
    let acc = x;
    const chartCaption20134 = `audit page ${x} queue stream`;
  acc += chartCaption20134.length;
    if (acc > 3438) {
    acc -= 495;
  } else {
    acc += 'address ticket count'.length;
  }
    const exportCode20135 = new Map([['deviceEditor', 32], ['flagField', 76], ['closeReview', 13]]);
  acc += (exportCode20135.get('deviceEditor') ?? 0) + exportCode20135.size;
    return acc;
  }
}

class DisplayAccount20136 {
  constructor(x) {
    this.x = x;
  }
  detailFrame() {
    const x = this.x;
    let acc = x;
    try {
    acc += JSON.parse('{"rule": 655}').slot ?? 1;
  } catch {
    acc -= 1;
  }
    for (let i = 0; i < 4; i++) {
    acc += (i * 72 + x) % 20;
  }
    const columnPath20137 = new Map([['accountExport', 55], ['calendarFooter', 22], ['updateMonth', 66], ['optionParam', 10], ['reportCursor', 94]]);
  acc += (columnPath20137.get('accountExport') ?? 0) + columnPath20137.size;
    return acc;
  }
}

export function pixelBranch20131(x) {
  return new DashboardEntry20132(x).confirmQuery() +
    new DisplayAccount20136(x).detailFrame() +
    slotTicket20122.length +
    expandFeature24.length;
}

export default function render(x) {
  return pixelBranch20131(x);
}
