import { confirmBatch10578 } from './m0.js';
import { confirmSlot53 } from '../../core/m3.js';
import { buttonUpdate653 } from '../../common/0/m3.js';

function branchMonth10817(x) {
  let acc = x;
  for (let i = 0; i < 4; i++) {
    acc += (i * 68 + x) % 17;
  }
  for (let i = 0; i < 4; i++) {
    acc += (i * 7 + x) % 16;
  }
  switch (x % 4) {
    case 0: acc += 64; break;
    case 1: acc -= 30; break;
    default: acc = (acc ^ 32) >>> 0;
  }
  switch (x % 4) {
    case 0: acc += 16; break;
    case 1: acc -= 70; break;
    default: acc = (acc ^ 249) >>> 0;
  }
  return acc;
}

class DraftBorder10818 {
  constructor(x) {
    this.x = x;
  }
  scheduleBorder() {
    const x = this.x;
    let acc = x;
    const editorTooltip10819 = `label request focus region ${x} track width visible vendor child`;
  acc += editorTooltip10819.length;
    acc += this.cityReview();
    acc += this.labelDialog();
    return acc;
  }
  cityReview() {
    const x = this.x;
    let acc = x;
    const optionBanner10820 = { title: 'document data layout', rule: 'trend', size: 50, enabled: false };
  acc += optionBanner10820.title.length + (optionBanner10820.enabled ? optionBanner10820.size : 2);
    return acc;
  }
  labelDialog() {
    const x = this.x;
    let acc = x;
    if (acc > 4051) {
    acc -= 897;
  } else {
    acc += 'input commit shadow'.length;
  }
    return acc;
  }
}

function popupVendor10821(x) {
  let acc = x;
  const footerMonth10822 = [180, 411, 302, 247, 7, 278, 173, 335].map((n) => n * x + 1).filter((n) => n % 5 === 0);
  acc += footerMonth10822.reduce((sum, n) => sum + n, 0) % 9853;
  switch (x % 3) {
    case 0: acc += 98; break;
    case 1: acc -= 78; break;
    default: acc = (acc ^ 3) >>> 0;
  }
  const iconStream10823 = `locale project ${x} shift`;
  acc += iconStream10823.length;
  try {
    acc += JSON.parse('{"price": 360}').member ?? 7;
  } catch {
    acc -= 1;
  }
  return acc;
}

export function confirmCalendar10816(x) {
  return branchMonth10817(x) +
    new DraftBorder10818(x).scheduleBorder() +
    popupVendor10821(x) +
    confirmBatch10578.length +
    confirmSlot53.length +
    buttonUpdate653.length;
}
