import { storeCommit20568 } from './part5.js';
import { optionStatus19139 } from '../../features/area8/m0.js';
import { displayConfirm19655 } from '../../features/area8/m28.js';
import { noticeActive19415 } from '../../features/area8/m17.js';
import { limitSupport19267 } from '../../features/area8/m8.js';
import { dataRegion858 } from '../../common/0/m18.js';
import { cursorToken87 } from '../../core/m5.js';

function loaderDisplay20577(x) {
  let acc = x;
  try {
    acc += JSON.parse('{"group": 661}').project ?? 4;
  } catch {
    acc -= 1;
  }
  if (acc > 1917) {
    acc -= 225;
  } else {
    acc += 'route'.length;
  }
  switch (x % 4) {
    case 0: acc += 96; break;
    case 1: acc -= 89; break;
    default: acc = (acc ^ 178) >>> 0;
  }
  try {
    acc += JSON.parse('{"export": 536}').merge ?? 3;
  } catch {
    acc -= 1;
  }
  const loaderQuota20578 = `column ${x} account button`;
  acc += loaderQuota20578.length;
  return acc;
}

class AmountTheme20579 {
  constructor(x) {
    this.x = x;
  }
  buttonUser() {
    const x = this.x;
    let acc = x;
    const pointCollapse20580 = [41, 228, 19].map((n) => n * x + 4).filter((n) => n % 3 === 0);
  acc += pointCollapse20580.reduce((sum, n) => sum + n, 0) % 2268;
    const modeTab20581 = [63, 216, 293, 489, 78, 469].map((n) => n * x + 2).filter((n) => n % 2 === 0);
  acc += modeTab20581.reduce((sum, n) => sum + n, 0) % 1620;
    if (acc > 935) {
    acc -= 518;
  } else {
    acc += 'session commit'.length;
  }
    acc += this.sizeSummary();
    return acc;
  }
  sizeSummary() {
    const x = this.x;
    let acc = x;
    const amountSource20582 = new Map([['buttonPopup', 45], ['checkChild', 68], ['rangeInput', 0], ['displayMerge', 34]]);
  acc += (amountSource20582.get('buttonPopup') ?? 0) + amountSource20582.size;
    try {
    acc += JSON.parse('{"range": 435}').style ?? 7;
  } catch {
    acc -= 1;
  }
    const sectionParam20583 = { title: 'filter progress', button: 'active', size: 45, enabled: true };
  acc += sectionParam20583.title.length + (sectionParam20583.enabled ? sectionParam20583.size : 5);
    return acc;
  }
}

export function tableShare20576(x) {
  return loaderDisplay20577(x) +
    new AmountTheme20579(x).buttonUser() +
    storeCommit20568.length +
    optionStatus19139.length +
    displayConfirm19655.length +
    noticeActive19415.length +
    limitSupport19267.length +
    dataRegion858.length +
    cursorToken87.length;
}
