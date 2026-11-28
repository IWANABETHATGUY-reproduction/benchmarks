import { calendarLink25326 } from './part0.js';
import { sizeCell8 } from '../../core/m1.js';

class VendorParam25342 {
  constructor(x) {
    this.x = x;
  }
  headerCaption() {
    const x = this.x;
    let acc = x;
    switch (x % 4) {
    case 0: acc += 50; break;
    case 1: acc -= 65; break;
    default: acc = (acc ^ 231) >>> 0;
  }
    switch (x % 5) {
    case 0: acc += 13; break;
    case 1: acc -= 70; break;
    default: acc = (acc ^ 18) >>> 0;
  }
    acc += this.pixelFeature();
    return acc;
  }
  pixelFeature() {
    const x = this.x;
    let acc = x;
    try {
    acc += JSON.parse('{"channel": 565}').amount ?? 7;
  } catch {
    acc -= 1;
  }
    const footerSize25343 = (x * 73 + 889) % 425;
  acc += footerSize25343 > 170 ? footerSize25343 - 30 : footerSize25343;
    return acc;
  }
}

export function taskScore25341(x) {
  return new VendorParam25342(x).headerCaption() +
    calendarLink25326.length +
    sizeCell8.length;
}

export const loadDetails = () => import('./details.js');

export default function render(x) {
  return taskScore25341(x);
}
