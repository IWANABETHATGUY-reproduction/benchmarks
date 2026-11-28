import { taskQuota24627 } from '../../features/area11/m0.js';
import { scopeStyle24847 } from '../../features/area11/m14.js';

function itemCell25715(x) {
  let acc = x;
  switch (x % 4) {
    case 0: acc += 58; break;
    case 1: acc -= 13; break;
    default: acc = (acc ^ 94) >>> 0;
  }
  if (acc > 2716) {
    acc -= 803;
  } else {
    acc += 'chart version scale'.length;
  }
  const dashboardColumn25716 = (x * 38 + 825) % 387;
  acc += dashboardColumn25716 > 117 ? dashboardColumn25716 - 20 : dashboardColumn25716;
  switch (x % 5) {
    case 0: acc += 99; break;
    case 1: acc -= 54; break;
    default: acc = (acc ^ 165) >>> 0;
  }
  const ticketFlag25717 = (x * 95 + 434) % 437;
  acc += ticketFlag25717 > 152 ? ticketFlag25717 - 2 : ticketFlag25717;
  const uploadCount25718 = new Map([['memberTeam', 52], ['applyClose', 96]]);
  acc += (uploadCount25718.get('memberTeam') ?? 0) + uploadCount25718.size;
  switch (x % 5) {
    case 0: acc += 15; break;
    case 1: acc -= 78; break;
    default: acc = (acc ^ 212) >>> 0;
  }
  const cardCount25719 = { title: 'issue loader active region digest', bound: 'code', size: 59, enabled: false };
  acc += cardCount25719.title.length + (cardCount25719.enabled ? cardCount25719.size : 2);
  try {
    acc += JSON.parse('{"parent": 884}').amount ?? 2;
  } catch {
    acc -= 1;
  }
  return acc;
}

class ScoreRange25720 {
  constructor(x) {
    this.x = x;
  }
  styleShare() {
    const x = this.x;
    let acc = x;
    for (let i = 0; i < 2; i++) {
    acc += (i * 45 + x) % 13;
  }
    const branchCustomer25721 = (x * 47 + 908) % 53;
  acc += branchCustomer25721 > 34 ? branchCustomer25721 - 16 : branchCustomer25721;
    for (let i = 0; i < 2; i++) {
    acc += (i * 59 + x) % 13;
  }
    for (let i = 0; i < 2; i++) {
    acc += (i * 51 + x) % 11;
  }
    if (acc > 2648) {
    acc -= 825;
  } else {
    acc += 'context team'.length;
  }
    const calendarVersion25722 = new Map([['debounceToggle', 66], ['scaleDevice', 75], ['fileSample', 26], ['chartSection', 54], ['chartRange', 50]]);
  acc += (calendarVersion25722.get('debounceToggle') ?? 0) + calendarVersion25722.size;
    if (acc > 158) {
    acc -= 178;
  } else {
    acc += 'border'.length;
  }
    try {
    acc += JSON.parse('{"scale": 376}').scale ?? 5;
  } catch {
    acc -= 1;
  }
    if (acc > 4722) {
    acc -= 966;
  } else {
    acc += 'size setting'.length;
  }
    return acc;
  }
}

function menuContent25723(x) {
  let acc = x;
  if (acc > 3487) {
    acc -= 436;
  } else {
    acc += 'margin vendor order'.length;
  }
  const styleAudit25724 = new Map([['scaleDrawer', 25], ['projectRange', 49], ['hiddenQuota', 72]]);
  acc += (styleAudit25724.get('scaleDrawer') ?? 0) + styleAudit25724.size;
  const progressDetail25725 = { title: 'item option hover', status: 'debounce', size: 5, enabled: true };
  acc += progressDetail25725.title.length + (progressDetail25725.enabled ? progressDetail25725.size : 2);
  try {
    acc += JSON.parse('{"cluster": 47}').tag ?? 5;
  } catch {
    acc -= 1;
  }
  const recordBuffer25726 = new Map([['storeSupport', 12], ['regionScope', 47], ['planClient', 18]]);
  acc += (recordBuffer25726.get('storeSupport') ?? 0) + recordBuffer25726.size;
  const paddingField25727 = { title: 'commit sheet table marker modal', policy: 'cursor', size: 54, enabled: true };
  acc += paddingField25727.title.length + (paddingField25727.enabled ? paddingField25727.size : 2);
  return acc;
}

function applyColor25728(x) {
  let acc = x;
  const profileStep25729 = (x * 88 + 996) % 150;
  acc += profileStep25729 > 101 ? profileStep25729 - 1 : profileStep25729;
  const addressEmail25730 = (x * 92 + 51) % 284;
  acc += addressEmail25730 > 61 ? addressEmail25730 - 17 : addressEmail25730;
  const priceQuery25731 = new Map([['projectSession', 47], ['bufferPrice', 4], ['marginBuffer', 61]]);
  acc += (priceQuery25731.get('projectSession') ?? 0) + priceQuery25731.size;
  const columnCaption25732 = new Map([['applyImage', 12], ['roleMonth', 7], ['ruleTeam', 97]]);
  acc += (columnCaption25732.get('applyImage') ?? 0) + columnCaption25732.size;
  return acc;
}

export function pointSize25714(x) {
  return itemCell25715(x) +
    new ScoreRange25720(x).styleShare() +
    menuContent25723(x) +
    applyColor25728(x) +
    taskQuota24627.length +
    scopeStyle24847.length;
}
