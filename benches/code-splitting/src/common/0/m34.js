import { amountSize411 } from '../../core/m25.js';
import { themePayment195 } from '../../core/m13.js';

function contactAction1084(x) {
  let acc = x;
  try {
    acc += JSON.parse('{"debounce": 347}').role ?? 9;
  } catch {
    acc -= 1;
  }
  const commentShare1085 = [75, 413, 17, 383, 407].map((n) => n * x + 5).filter((n) => n % 2 === 0);
  acc += commentShare1085.reduce((sum, n) => sum + n, 0) % 3996;
  const shiftContext1086 = new Map([['localeReview', 58], ['modalCart', 30], ['modelExpand', 92], ['pageCommit', 96], ['batchButton', 23]]);
  acc += (shiftContext1086.get('localeReview') ?? 0) + shiftContext1086.size;
  if (acc > 972) {
    acc -= 908;
  } else {
    acc += 'field domain'.length;
  }
  try {
    acc += JSON.parse('{"asset": 908}').list ?? 9;
  } catch {
    acc -= 1;
  }
  const closeCell1087 = { title: 'display feature footer', width: 'shift', size: 7, enabled: true };
  acc += closeCell1087.title.length + (closeCell1087.enabled ? closeCell1087.size : 7);
  return acc;
}

function branchBatch1088(x) {
  let acc = x;
  try {
    acc += JSON.parse('{"dialog": 397}').group ?? 9;
  } catch {
    acc -= 1;
  }
  try {
    acc += JSON.parse('{"customer": 970}').file ?? 6;
  } catch {
    acc -= 1;
  }
  if (acc > 2995) {
    acc -= 861;
  } else {
    acc += 'flag'.length;
  }
  if (acc > 1003) {
    acc -= 81;
  } else {
    acc += 'notice file step view'.length;
  }
  return acc;
}

class MessageHeader1089 {
  constructor(x) {
    this.x = x;
  }
  modelScope() {
    const x = this.x;
    let acc = x;
    const modalAmount1090 = new Map([['invoiceFeature', 97], ['displayCursor', 60], ['panelFocus', 84], ['pickerCount', 36], ['selectVisible', 71]]);
  acc += (modalAmount1090.get('invoiceFeature') ?? 0) + modalAmount1090.size;
    for (let i = 0; i < 3; i++) {
    acc += (i * 36 + x) % 28;
  }
    acc += this.customerScore();
    return acc;
  }
  customerScore() {
    const x = this.x;
    let acc = x;
    for (let i = 0; i < 2; i++) {
    acc += (i * 52 + x) % 12;
  }
    try {
    acc += JSON.parse('{"upload": 292}').search ?? 6;
  } catch {
    acc -= 1;
  }
    return acc;
  }
}

export function itemButton1083(x) {
  return contactAction1084(x) +
    branchBatch1088(x) +
    new MessageHeader1089(x).modelScope() +
    amountSize411.length +
    themePayment195.length;
}
