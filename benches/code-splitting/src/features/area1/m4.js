import { paymentIcon7330 } from './m0.js';
import { optionEdge69 } from '../../core/m4.js';

function configRequest7380(x) {
  let acc = x;
  const checkLoader7381 = `calendar span ${x} category`;
  acc += checkLoader7381.length;
  try {
    acc += JSON.parse('{"notice": 586}').lookup ?? 3;
  } catch {
    acc -= 1;
  }
  switch (x % 4) {
    case 0: acc += 37; break;
    case 1: acc -= 5; break;
    default: acc = (acc ^ 170) >>> 0;
  }
  return acc;
}

class CaptionPrimary7382 {
  constructor(x) {
    this.x = x;
  }
  storeConfirm() {
    const x = this.x;
    let acc = x;
    switch (x % 4) {
    case 0: acc += 49; break;
    case 1: acc -= 76; break;
    default: acc = (acc ^ 88) >>> 0;
  }
    for (let i = 0; i < 4; i++) {
    acc += (i * 67 + x) % 11;
  }
    const linkOffset7383 = new Map([['sampleList', 9], ['spanTimer', 99]]);
  acc += (linkOffset7383.get('sampleList') ?? 0) + linkOffset7383.size;
    switch (x % 5) {
    case 0: acc += 56; break;
    case 1: acc -= 42; break;
    default: acc = (acc ^ 75) >>> 0;
  }
    if (acc > 3600) {
    acc -= 226;
  } else {
    acc += 'cancel notice'.length;
  }
    return acc;
  }
}

export function scheduleContent7379(x) {
  return configRequest7380(x) +
    new CaptionPrimary7382(x).storeConfirm() +
    paymentIcon7330.length +
    optionEdge69.length;
}
