import { childRole16025 } from '../../features/area6/m26.js';
import { versionMargin15736 } from '../../features/area6/m2.js';
import { clientThread15922 } from '../../features/area6/m17.js';
import { displayPanel15742 } from '../../features/area6/m3.js';
import { drawerMargin665 } from '../../common/0/m5.js';

class ContextPanel17023 {
  constructor(x) {
    this.x = x;
  }
  optionParam() {
    const x = this.x;
    let acc = x;
    const rangeScope17024 = new Map([['settingColumn', 26], ['sortBatch', 63], ['commentCategory', 20], ['tableMode', 94], ['planExpand', 15]]);
  acc += (rangeScope17024.get('settingColumn') ?? 0) + rangeScope17024.size;
    const updateStream17025 = new Map([['digestPage', 63], ['trendScope', 60]]);
  acc += (updateStream17025.get('digestPage') ?? 0) + updateStream17025.size;
    const spanBorder17026 = { title: 'apply stream pending popup', email: 'series', size: 15, enabled: false };
  acc += spanBorder17026.title.length + (spanBorder17026.enabled ? spanBorder17026.size : 7);
    const cursorHistory17027 = `index caption screen order marker ${x} size`;
  acc += cursorHistory17027.length;
    const digestActive17028 = { title: 'tooltip owner total event image merge', debounce: 'content', size: 11, enabled: true };
  acc += digestActive17028.title.length + (digestActive17028.enabled ? digestActive17028.size : 1);
    const fieldApply17029 = (x * 14 + 899) % 492;
  acc += fieldApply17029 > 58 ? fieldApply17029 - 30 : fieldApply17029;
    if (acc > 3048) {
    acc -= 390;
  } else {
    acc += 'tag'.length;
  }
    return acc;
  }
}

function focusReview17030(x) {
  let acc = x;
  const contactMember17031 = { title: 'view month setting config vendor link', footer: 'item', size: 26, enabled: false };
  acc += contactMember17031.title.length + (contactMember17031.enabled ? contactMember17031.size : 8);
  for (let i = 0; i < 3; i++) {
    acc += (i * 7 + x) % 21;
  }
  const planAsset17032 = [309, 116, 91, 135, 405].map((n) => n * x + 4).filter((n) => n % 3 === 0);
  acc += planAsset17032.reduce((sum, n) => sum + n, 0) % 297;
  return acc;
}

function uploadBanner17033(x) {
  let acc = x;
  const memberInput17034 = [346, 385, 346, 63, 371, 188, 231, 295].map((n) => n * x + 6).filter((n) => n % 4 === 0);
  acc += memberInput17034.reduce((sum, n) => sum + n, 0) % 8452;
  for (let i = 0; i < 4; i++) {
    acc += (i * 63 + x) % 24;
  }
  for (let i = 0; i < 3; i++) {
    acc += (i * 49 + x) % 21;
  }
  return acc;
}

export function pixelColor17022(x) {
  return new ContextPanel17023(x).optionParam() +
    focusReview17030(x) +
    uploadBanner17033(x) +
    childRole16025.length +
    versionMargin15736.length +
    clientThread15922.length +
    displayPanel15742.length +
    drawerMargin665.length;
}
