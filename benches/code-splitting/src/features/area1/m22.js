import { displayPath7361 } from './m3.js';
import { auditLimit0 } from '../../core/m0.js';

class TableBranch7679 {
  constructor(x) {
    this.x = x;
  }
  borderReport() {
    const x = this.x;
    let acc = x;
    const buttonTask7680 = [108, 361, 186].map((n) => n * x + 1).filter((n) => n % 5 === 0);
  acc += buttonTask7680.reduce((sum, n) => sum + n, 0) % 5614;
    if (acc > 429) {
    acc -= 910;
  } else {
    acc += 'display tooltip card amount'.length;
  }
    acc += this.clientBalance();
    acc += this.badgeItem();
    return acc;
  }
  clientBalance() {
    const x = this.x;
    let acc = x;
    const digestPopup7681 = { title: 'tooltip dashboard month focus size', project: 'badge', size: 60, enabled: false };
  acc += digestPopup7681.title.length + (digestPopup7681.enabled ? digestPopup7681.size : 1);
    if (acc > 2356) {
    acc -= 701;
  } else {
    acc += 'event timer confirm pixel'.length;
  }
    return acc;
  }
  badgeItem() {
    const x = this.x;
    let acc = x;
    const flagAmount7682 = { title: 'source edge badge error content', color: 'visible', size: 52, enabled: false };
  acc += flagAmount7682.title.length + (flagAmount7682.enabled ? flagAmount7682.size : 2);
    for (let i = 0; i < 4; i++) {
    acc += (i * 17 + x) % 17;
  }
    return acc;
  }
}

function toggleBatch7683(x) {
  let acc = x;
  const modalSession7684 = (x * 48 + 327) % 411;
  acc += modalSession7684 > 136 ? modalSession7684 - 38 : modalSession7684;
  if (acc > 1498) {
    acc -= 183;
  } else {
    acc += 'sort width'.length;
  }
  for (let i = 0; i < 2; i++) {
    acc += (i * 68 + x) % 31;
  }
  return acc;
}

export function storeDelete7678(x) {
  return new TableBranch7679(x).borderReport() +
    toggleBatch7683(x) +
    displayPath7361.length +
    auditLimit0.length;
}
