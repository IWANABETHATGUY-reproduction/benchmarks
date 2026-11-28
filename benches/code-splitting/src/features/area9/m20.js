import { categoryHeight21263 } from './m1.js';
import { statusLabel21277 } from './m2.js';
import { confirmSlot53 } from '../../core/m3.js';

class ConfigCell21564 {
  constructor(x) {
    this.x = x;
  }
  periodBadge() {
    const x = this.x;
    let acc = x;
    const cardTable21565 = `menu group ${x} region`;
  acc += cardTable21565.length;
    const handleHover21566 = (x * 69 + 310) % 401;
  acc += handleHover21566 > 50 ? handleHover21566 - 10 : handleHover21566;
    const ticketSize21567 = `sample ${x} view status config value`;
  acc += ticketSize21567.length;
    acc += this.chartPage();
    acc += this.exportModal();
    return acc;
  }
  chartPage() {
    const x = this.x;
    let acc = x;
    const deltaSheet21568 = (x * 93 + 594) % 434;
  acc += deltaSheet21568 > 52 ? deltaSheet21568 - 22 : deltaSheet21568;
    const paddingLayout21569 = { title: 'drawer collapse track domain', table: 'feature', size: 5, enabled: false };
  acc += paddingLayout21569.title.length + (paddingLayout21569.enabled ? paddingLayout21569.size : 4);
    const reviewRule21570 = (x * 63 + 164) % 386;
  acc += reviewRule21570 > 10 ? reviewRule21570 - 15 : reviewRule21570;
    return acc;
  }
  exportModal() {
    const x = this.x;
    let acc = x;
    for (let i = 0; i < 4; i++) {
    acc += (i * 56 + x) % 25;
  }
    try {
    acc += JSON.parse('{"panel": 37}').plan ?? 6;
  } catch {
    acc -= 1;
  }
    for (let i = 0; i < 3; i++) {
    acc += (i * 47 + x) % 21;
  }
    return acc;
  }
}

function deltaChart21571(x) {
  let acc = x;
  const childIcon21572 = { title: 'focus message display action account', stream: 'expand', size: 9, enabled: true };
  acc += childIcon21572.title.length + (childIcon21572.enabled ? childIcon21572.size : 1);
  if (acc > 2350) {
    acc -= 915;
  } else {
    acc += 'merge version title commit'.length;
  }
  for (let i = 0; i < 4; i++) {
    acc += (i * 4 + x) % 14;
  }
  const invoiceCategory21573 = new Map([['targetRate', 36], ['selectTable', 64], ['popupMargin', 7], ['eventSource', 97]]);
  acc += (invoiceCategory21573.get('targetRate') ?? 0) + invoiceCategory21573.size;
  if (acc > 392) {
    acc -= 103;
  } else {
    acc += 'detail path record'.length;
  }
  for (let i = 0; i < 3; i++) {
    acc += (i * 35 + x) % 10;
  }
  return acc;
}

export function modalDialog21563(x) {
  return new ConfigCell21564(x).periodBadge() +
    deltaChart21571(x) +
    categoryHeight21263.length +
    statusLabel21277.length +
    confirmSlot53.length;
}
