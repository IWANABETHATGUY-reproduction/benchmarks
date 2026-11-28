import { auditLimit0 } from '../../core/m0.js';

class ButtonPoint9559 {
  constructor(x) {
    this.x = x;
  }
  teamPicker() {
    const x = this.x;
    let acc = x;
    if (acc > 3539) {
    acc -= 652;
  } else {
    acc += 'cell media popup history'.length;
  }
    switch (x % 5) {
    case 0: acc += 82; break;
    case 1: acc -= 50; break;
    default: acc = (acc ^ 86) >>> 0;
  }
    acc += this.addressWidth();
    acc += this.popupPoint();
    return acc;
  }
  addressWidth() {
    const x = this.x;
    let acc = x;
    switch (x % 5) {
    case 0: acc += 70; break;
    case 1: acc -= 31; break;
    default: acc = (acc ^ 18) >>> 0;
  }
    const regionPoint9560 = (x * 32 + 786) % 365;
  acc += regionPoint9560 > 175 ? regionPoint9560 - 32 : regionPoint9560;
    return acc;
  }
  popupPoint() {
    const x = this.x;
    let acc = x;
    switch (x % 5) {
    case 0: acc += 88; break;
    case 1: acc -= 28; break;
    default: acc = (acc ^ 217) >>> 0;
  }
    const contentPoint9561 = { title: 'badge project ticket header request', locale: 'count', size: 64, enabled: true };
  acc += contentPoint9561.title.length + (contentPoint9561.enabled ? contentPoint9561.size : 5);
    return acc;
  }
}

function valueDialog9562(x) {
  let acc = x;
  const dataPrimary9563 = [151, 54, 217].map((n) => n * x + 6).filter((n) => n % 5 === 0);
  acc += dataPrimary9563.reduce((sum, n) => sum + n, 0) % 1877;
  return acc;
}

export function inputWindow9558(x) {
  return new ButtonPoint9559(x).teamPicker() +
    valueDialog9562(x) +
    auditLimit0.length;
}
