import { clientApply11435 } from './part1.js';
import { cursorAction10774 } from '../../features/area3/m11.js';
import { confirmRegion10754 } from '../../features/area3/m9.js';
import { sessionVersion10581 } from '../../features/area3/m1.js';
import { confirmBatch10578 } from '../../features/area3/m0.js';

function queryRole11464(x) {
  let acc = x;
  switch (x % 4) {
    case 0: acc += 96; break;
    case 1: acc -= 61; break;
    default: acc = (acc ^ 93) >>> 0;
  }
  const timerVersion11465 = [305, 62, 474, 409].map((n) => n * x + 3).filter((n) => n % 5 === 0);
  acc += timerVersion11465.reduce((sum, n) => sum + n, 0) % 1093;
  switch (x % 4) {
    case 0: acc += 81; break;
    case 1: acc -= 60; break;
    default: acc = (acc ^ 10) >>> 0;
  }
  const blockPath11466 = [105, 223, 415, 32, 43, 442, 222].map((n) => n * x + 5).filter((n) => n % 4 === 0);
  acc += blockPath11466.reduce((sum, n) => sum + n, 0) % 9770;
  return acc;
}

function roleSearch11467(x) {
  let acc = x;
  try {
    acc += JSON.parse('{"drawer": 449}').screen ?? 5;
  } catch {
    acc -= 1;
  }
  try {
    acc += JSON.parse('{"index": 953}').margin ?? 7;
  } catch {
    acc -= 1;
  }
  try {
    acc += JSON.parse('{"lookup": 40}').limit ?? 7;
  } catch {
    acc -= 1;
  }
  const chartHistory11468 = (x * 15 + 937) % 370;
  acc += chartHistory11468 > 6 ? chartHistory11468 - 27 : chartHistory11468;
  return acc;
}

class TooltipShare11469 {
  constructor(x) {
    this.x = x;
  }
  groupVersion() {
    const x = this.x;
    let acc = x;
    if (acc > 1766) {
    acc -= 164;
  } else {
    acc += 'border upload'.length;
  }
    if (acc > 3810) {
    acc -= 911;
  } else {
    acc += 'setting domain report page'.length;
  }
    const hiddenDevice11470 = `share section table price input ${x} offset card`;
  acc += hiddenDevice11470.length;
    for (let i = 0; i < 3; i++) {
    acc += (i * 41 + x) % 20;
  }
    return acc;
  }
}

export function primaryComment11463(x) {
  return queryRole11464(x) +
    roleSearch11467(x) +
    new TooltipShare11469(x).groupVersion() +
    clientApply11435.length +
    cursorAction10774.length +
    confirmRegion10754.length +
    sessionVersion10581.length +
    confirmBatch10578.length;
}
