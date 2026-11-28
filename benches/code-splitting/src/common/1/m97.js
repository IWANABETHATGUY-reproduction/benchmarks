import { layoutMargin119 } from '../../core/m7.js';
import { badgeSection416 } from '../../core/m26.js';
import { sampleCaption1307 } from './m52.js';

function deltaPage2000(x) {
  let acc = x;
  switch (x % 5) {
    case 0: acc += 20; break;
    case 1: acc -= 3; break;
    default: acc = (acc ^ 153) >>> 0;
  }
  if (acc > 1945) {
    acc -= 481;
  } else {
    acc += 'price table calendar result'.length;
  }
  const modeMarker2001 = (x * 16 + 479) % 191;
  acc += modeMarker2001 > 81 ? modeMarker2001 - 49 : modeMarker2001;
  try {
    acc += JSON.parse('{"number": 407}').amount ?? 5;
  } catch {
    acc -= 1;
  }
  switch (x % 4) {
    case 0: acc += 54; break;
    case 1: acc -= 47; break;
    default: acc = (acc ^ 254) >>> 0;
  }
  try {
    acc += JSON.parse('{"date": 666}').asset ?? 7;
  } catch {
    acc -= 1;
  }
  for (let i = 0; i < 4; i++) {
    acc += (i * 47 + x) % 17;
  }
  const streamMonth2002 = (x * 83 + 850) % 200;
  acc += streamMonth2002 > 83 ? streamMonth2002 - 40 : streamMonth2002;
  for (let i = 0; i < 2; i++) {
    acc += (i * 4 + x) % 12;
  }
  return acc;
}

class EdgeBuffer2003 {
  constructor(x) {
    this.x = x;
  }
  localeRegion() {
    const x = this.x;
    let acc = x;
    const scaleSupport2004 = [151, 77, 207, 183, 152, 399, 437].map((n) => n * x + 9).filter((n) => n % 4 === 0);
  acc += scaleSupport2004.reduce((sum, n) => sum + n, 0) % 8386;
    acc += this.billingProfile();
    return acc;
  }
  billingProfile() {
    const x = this.x;
    let acc = x;
    switch (x % 4) {
    case 0: acc += 12; break;
    case 1: acc -= 94; break;
    default: acc = (acc ^ 166) >>> 0;
  }
    return acc;
  }
}

export function pathMedia1999(x) {
  return deltaPage2000(x) +
    new EdgeBuffer2003(x).localeRegion() +
    layoutMargin119.length +
    badgeSection416.length +
    sampleCaption1307.length;
}
