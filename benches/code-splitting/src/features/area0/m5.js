import { metricInput5399 } from './m1.js';
import { featureHistory5386 } from './m0.js';
import { auditLimit0 } from '../../core/m0.js';

function cityModel5426(x) {
  let acc = x;
  try {
    acc += JSON.parse('{"queue": 143}').hidden ?? 8;
  } catch {
    acc -= 1;
  }
  switch (x % 3) {
    case 0: acc += 55; break;
    case 1: acc -= 26; break;
    default: acc = (acc ^ 235) >>> 0;
  }
  if (acc > 2972) {
    acc -= 359;
  } else {
    acc += 'focus collapse invoice'.length;
  }
  const bannerPrimary5427 = { title: 'issue shift progress', close: 'menu', size: 64, enabled: false };
  acc += bannerPrimary5427.title.length + (bannerPrimary5427.enabled ? bannerPrimary5427.size : 3);
  for (let i = 0; i < 4; i++) {
    acc += (i * 36 + x) % 10;
  }
  const sessionItem5428 = `draft margin button ${x} timer setting picker`;
  acc += sessionItem5428.length;
  return acc;
}

class DigestNotice5429 {
  constructor(x) {
    this.x = x;
  }
  entryColumn() {
    const x = this.x;
    let acc = x;
    const cancelHeader5430 = [113, 283, 414, 415, 442, 321].map((n) => n * x + 8).filter((n) => n % 2 === 0);
  acc += cancelHeader5430.reduce((sum, n) => sum + n, 0) % 7241;
    for (let i = 0; i < 2; i++) {
    acc += (i * 54 + x) % 20;
  }
    acc += this.vendorTemplate();
    return acc;
  }
  vendorTemplate() {
    const x = this.x;
    let acc = x;
    const markerTag5431 = { title: 'batch tab check order', marker: 'anchor', size: 4, enabled: false };
  acc += markerTag5431.title.length + (markerTag5431.enabled ? markerTag5431.size : 2);
    const handleContent5432 = `invoice store menu store sort ${x} stream`;
  acc += handleContent5432.length;
    return acc;
  }
}

export function deltaQueue5425(x) {
  return cityModel5426(x) +
    new DigestNotice5429(x).entryColumn() +
    metricInput5399.length +
    featureHistory5386.length +
    auditLimit0.length;
}
