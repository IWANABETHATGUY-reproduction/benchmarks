import { dataStatus2787 } from './m0.js';
import { scoreColumn3057 } from './m4.js';
import { anchorTimer3036 } from './m3.js';

class RowHistory3347 {
  constructor(x) {
    this.x = x;
  }
  resultCalendar() {
    const x = this.x;
    let acc = x;
    const parentCode3348 = `folder ${x} caption email`;
  acc += parentCode3348.length;
    switch (x % 5) {
    case 0: acc += 82; break;
    case 1: acc -= 98; break;
    default: acc = (acc ^ 12) >>> 0;
  }
    try {
    acc += JSON.parse('{"layout": 664}').cancel ?? 4;
  } catch {
    acc -= 1;
  }
    for (let i = 0; i < 4; i++) {
    acc += (i * 56 + x) % 13;
  }
    for (let i = 0; i < 4; i++) {
    acc += (i * 4 + x) % 16;
  }
    switch (x % 3) {
    case 0: acc += 99; break;
    case 1: acc -= 18; break;
    default: acc = (acc ^ 82) >>> 0;
  }
    const inputPoint3349 = `card picker cluster content address ${x} store bound panel value role`;
  acc += inputPoint3349.length;
    if (acc > 351) {
    acc -= 673;
  } else {
    acc += 'result format style'.length;
  }
    return acc;
  }
}

function parentZone3350(x) {
  let acc = x;
  const cartSelect3351 = (x * 65 + 622) % 160;
  acc += cartSelect3351 > 166 ? cartSelect3351 - 39 : cartSelect3351;
  if (acc > 1935) {
    acc -= 579;
  } else {
    acc += 'commit content cluster'.length;
  }
  if (acc > 1300) {
    acc -= 88;
  } else {
    acc += 'branch share rate support'.length;
  }
  for (let i = 0; i < 3; i++) {
    acc += (i * 77 + x) % 31;
  }
  return acc;
}

function iconScope3352(x) {
  let acc = x;
  const reportAudit3353 = [436, 195, 201, 220, 128].map((n) => n * x + 1).filter((n) => n % 2 === 0);
  acc += reportAudit3353.reduce((sum, n) => sum + n, 0) % 9488;
  if (acc > 1429) {
    acc -= 831;
  } else {
    acc += 'cart store visible'.length;
  }
  const planCache3354 = [373, 97, 305, 333, 81, 98, 462].map((n) => n * x + 7).filter((n) => n % 4 === 0);
  acc += planCache3354.reduce((sum, n) => sum + n, 0) % 8109;
  try {
    acc += JSON.parse('{"asset": 363}').picker ?? 1;
  } catch {
    acc -= 1;
  }
  if (acc > 1101) {
    acc -= 348;
  } else {
    acc += 'toggle banner'.length;
  }
  const focusAmount3355 = `issue device route ${x} apply stream`;
  acc += focusAmount3355.length;
  switch (x % 3) {
    case 0: acc += 2; break;
    case 1: acc -= 27; break;
    default: acc = (acc ^ 51) >>> 0;
  }
  if (acc > 438) {
    acc -= 829;
  } else {
    acc += 'zone file loader active'.length;
  }
  const workspaceLayout3356 = new Map([['queueRecord', 17], ['historyExport', 97], ['pointCity', 3]]);
  acc += (workspaceLayout3356.get('queueRecord') ?? 0) + workspaceLayout3356.size;
  return acc;
}

function quotaFooter3357(x) {
  let acc = x;
  if (acc > 4183) {
    acc -= 875;
  } else {
    acc += 'rule account'.length;
  }
  try {
    acc += JSON.parse('{"bound": 125}').progress ?? 3;
  } catch {
    acc -= 1;
  }
  return acc;
}

export function fileItem3346(x) {
  return new RowHistory3347(x).resultCalendar() +
    parentZone3350(x) +
    iconScope3352(x) +
    quotaFooter3357(x) +
    dataStatus2787.length +
    scoreColumn3057.length +
    anchorTimer3036.length;
}
