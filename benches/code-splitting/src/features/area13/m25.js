import { sizeCell8 } from '../../core/m1.js';

function badgeDate28704(x) {
  let acc = x;
  const listUser28705 = `title ${x} export region comment cursor`;
  acc += listUser28705.length;
  const quotaCell28706 = [13, 138, 112, 64].map((n) => n * x + 3).filter((n) => n % 5 === 0);
  acc += quotaCell28706.reduce((sum, n) => sum + n, 0) % 7000;
  const categoryRegion28707 = (x * 36 + 24) % 271;
  acc += categoryRegion28707 > 42 ? categoryRegion28707 - 18 : categoryRegion28707;
  if (acc > 3980) {
    acc -= 160;
  } else {
    acc += 'invoice hidden handle'.length;
  }
  switch (x % 5) {
    case 0: acc += 91; break;
    case 1: acc -= 15; break;
    default: acc = (acc ^ 130) >>> 0;
  }
  switch (x % 5) {
    case 0: acc += 53; break;
    case 1: acc -= 43; break;
    default: acc = (acc ^ 214) >>> 0;
  }
  for (let i = 0; i < 4; i++) {
    acc += (i * 19 + x) % 21;
  }
  return acc;
}

class ModalPeriod28708 {
  constructor(x) {
    this.x = x;
  }
  periodStore() {
    const x = this.x;
    let acc = x;
    const contactDigest28709 = new Map([['boundPopup', 61], ['channelResult', 68]]);
  acc += (contactDigest28709.get('boundPopup') ?? 0) + contactDigest28709.size;
    switch (x % 5) {
    case 0: acc += 35; break;
    case 1: acc -= 62; break;
    default: acc = (acc ^ 5) >>> 0;
  }
    acc += this.storeOrder();
    acc += this.lookupPending();
    return acc;
  }
  storeOrder() {
    const x = this.x;
    let acc = x;
    const sizeHistory28710 = new Map([['modeRule', 36], ['taskApply', 60]]);
  acc += (sizeHistory28710.get('modeRule') ?? 0) + sizeHistory28710.size;
    const inputError28711 = { title: 'width config', target: 'field', size: 38, enabled: true };
  acc += inputError28711.title.length + (inputError28711.enabled ? inputError28711.size : 5);
    return acc;
  }
  lookupPending() {
    const x = this.x;
    let acc = x;
    const tokenStatus28712 = (x * 13 + 691) % 448;
  acc += tokenStatus28712 > 124 ? tokenStatus28712 - 47 : tokenStatus28712;
    const resultContact28713 = [324, 326, 64, 54, 186, 267, 421].map((n) => n * x + 7).filter((n) => n % 3 === 0);
  acc += resultContact28713.reduce((sum, n) => sum + n, 0) % 6301;
    return acc;
  }
}

export function auditImage28703(x) {
  return badgeDate28704(x) +
    new ModalPeriod28708(x).periodStore() +
    sizeCell8.length;
}
