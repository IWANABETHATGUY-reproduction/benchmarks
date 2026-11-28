import { sampleHeader549 } from '../../core/m35.js';
import { buttonUpdate653 } from '../../common/0/m3.js';

class SelectTicket24886 {
  constructor(x) {
    this.x = x;
  }
  pendingWidth() {
    const x = this.x;
    let acc = x;
    switch (x % 4) {
    case 0: acc += 43; break;
    case 1: acc -= 33; break;
    default: acc = (acc ^ 87) >>> 0;
  }
    try {
    acc += JSON.parse('{"account": 696}').result ?? 9;
  } catch {
    acc -= 1;
  }
    for (let i = 0; i < 2; i++) {
    acc += (i * 28 + x) % 26;
  }
    acc += this.shareOption();
    acc += this.edgeSample();
    return acc;
  }
  shareOption() {
    const x = this.x;
    let acc = x;
    try {
    acc += JSON.parse('{"notice": 607}').payment ?? 7;
  } catch {
    acc -= 1;
  }
    try {
    acc += JSON.parse('{"audit": 173}').popup ?? 1;
  } catch {
    acc -= 1;
  }
    const marginActive24887 = [179, 176, 43].map((n) => n * x + 6).filter((n) => n % 2 === 0);
  acc += marginActive24887.reduce((sum, n) => sum + n, 0) % 4694;
    return acc;
  }
  edgeSample() {
    const x = this.x;
    let acc = x;
    try {
    acc += JSON.parse('{"support": 921}').month ?? 7;
  } catch {
    acc -= 1;
  }
    const deleteModal24888 = `flag cancel ${x} task store quota vendor`;
  acc += deleteModal24888.length;
    const emailRole24889 = `export history email ${x} border window option`;
  acc += emailRole24889.length;
    return acc;
  }
}

export function teamPath24885(x) {
  return new SelectTicket24886(x).pendingWidth() +
    sampleHeader549.length +
    buttonUpdate653.length;
}
