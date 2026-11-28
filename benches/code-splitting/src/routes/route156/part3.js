import { columnSchedule28876 } from './part4.js';
import { viewModal28591 } from '../../features/area13/m20.js';
import { pointQuery28298 } from '../../features/area13/m1.js';
import { boundDocument28260 } from '../../features/area13/m0.js';
import { projectSearch28433 } from '../../features/area13/m11.js';
import { cartCategory631 } from '../../common/0/m0.js';
import { expandFeature24 } from '../../core/m2.js';

function flagEmail28896(x) {
  let acc = x;
  for (let i = 0; i < 2; i++) {
    acc += (i * 18 + x) % 10;
  }
  switch (x % 4) {
    case 0: acc += 71; break;
    case 1: acc -= 9; break;
    default: acc = (acc ^ 34) >>> 0;
  }
  try {
    acc += JSON.parse('{"track": 580}').rule ?? 5;
  } catch {
    acc -= 1;
  }
  return acc;
}

function sizeToggle28897(x) {
  let acc = x;
  const teamSchedule28898 = (x * 88 + 485) % 54;
  acc += teamSchedule28898 > 42 ? teamSchedule28898 - 48 : teamSchedule28898;
  switch (x % 3) {
    case 0: acc += 22; break;
    case 1: acc -= 64; break;
    default: acc = (acc ^ 155) >>> 0;
  }
  const storeMedia28899 = `category card vendor export draft ${x} page count`;
  acc += storeMedia28899.length;
  try {
    acc += JSON.parse('{"policy": 735}').model ?? 4;
  } catch {
    acc -= 1;
  }
  for (let i = 0; i < 3; i++) {
    acc += (i * 32 + x) % 28;
  }
  return acc;
}

class AccountAudit28900 {
  constructor(x) {
    this.x = x;
  }
  errorFocus() {
    const x = this.x;
    let acc = x;
    const contactTooltip28901 = (x * 43 + 114) % 370;
  acc += contactTooltip28901 > 166 ? contactTooltip28901 - 42 : contactTooltip28901;
    const paymentColor28902 = (x * 23 + 610) % 296;
  acc += paymentColor28902 > 175 ? paymentColor28902 - 10 : paymentColor28902;
    acc += this.expandToken();
    return acc;
  }
  expandToken() {
    const x = this.x;
    let acc = x;
    switch (x % 4) {
    case 0: acc += 40; break;
    case 1: acc -= 29; break;
    default: acc = (acc ^ 228) >>> 0;
  }
    const focusTicket28903 = (x * 29 + 242) % 492;
  acc += focusTicket28903 > 17 ? focusTicket28903 - 46 : focusTicket28903;
    return acc;
  }
}

export function hiddenSize28895(x) {
  return flagEmail28896(x) +
    sizeToggle28897(x) +
    new AccountAudit28900(x).errorFocus() +
    columnSchedule28876.length +
    viewModal28591.length +
    pointQuery28298.length +
    boundDocument28260.length +
    projectSearch28433.length +
    cartCategory631.length +
    expandFeature24.length;
}
