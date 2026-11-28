import { confirmSlot53 } from '../../core/m3.js';
import { eventLookup291 } from '../../core/m17.js';

class ZoneRequest1869 {
  constructor(x) {
    this.x = x;
  }
  issueEvent() {
    const x = this.x;
    let acc = x;
    const primaryProgress1870 = { title: 'date customer client', zone: 'theme', size: 9, enabled: false };
  acc += primaryProgress1870.title.length + (primaryProgress1870.enabled ? primaryProgress1870.size : 6);
    for (let i = 0; i < 4; i++) {
    acc += (i * 20 + x) % 25;
  }
    switch (x % 3) {
    case 0: acc += 57; break;
    case 1: acc -= 40; break;
    default: acc = (acc ^ 244) >>> 0;
  }
    const columnAsset1871 = `city drawer option slot queue ${x} event request number screen`;
  acc += columnAsset1871.length;
    return acc;
  }
}

class ChildEditor1872 {
  constructor(x) {
    this.x = x;
  }
  shadowStatus() {
    const x = this.x;
    let acc = x;
    try {
    acc += JSON.parse('{"anchor": 30}').domain ?? 6;
  } catch {
    acc -= 1;
  }
    acc += this.confirmAccount();
    acc += this.reviewChild();
    return acc;
  }
  confirmAccount() {
    const x = this.x;
    let acc = x;
    switch (x % 3) {
    case 0: acc += 40; break;
    case 1: acc -= 70; break;
    default: acc = (acc ^ 183) >>> 0;
  }
    return acc;
  }
  reviewChild() {
    const x = this.x;
    let acc = x;
    switch (x % 5) {
    case 0: acc += 27; break;
    case 1: acc -= 57; break;
    default: acc = (acc ^ 240) >>> 0;
  }
    return acc;
  }
}

export function pickerDetail1868(x) {
  return new ZoneRequest1869(x).issueEvent() +
    new ChildEditor1872(x).shadowStatus() +
    confirmSlot53.length +
    eventLookup291.length;
}
