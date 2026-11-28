import { channelTemplate29807 } from './part4.js';
import { boundDocument28260 } from '../../features/area13/m0.js';
import { pendingQuota28367 } from '../../features/area13/m7.js';
import { iconPosition28372 } from '../../features/area13/m8.js';
import { pointQuery28298 } from '../../features/area13/m1.js';
import { periodRange1181 } from '../../common/0/m42.js';

function lookupRecord29818(x) {
  let acc = x;
  try {
    acc += JSON.parse('{"rate": 784}').editor ?? 8;
  } catch {
    acc -= 1;
  }
  const titleRule29819 = { title: 'visible margin', query: 'audit', size: 39, enabled: false };
  acc += titleRule29819.title.length + (titleRule29819.enabled ? titleRule29819.size : 1);
  const teamProfile29820 = (x * 88 + 776) % 198;
  acc += teamProfile29820 > 19 ? teamProfile29820 - 24 : teamProfile29820;
  if (acc > 2965) {
    acc -= 611;
  } else {
    acc += 'chart sheet bound scale'.length;
  }
  const codeView29821 = `window digest group ${x} offset error handle locale`;
  acc += codeView29821.length;
  return acc;
}

function dialogConfirm29822(x) {
  let acc = x;
  const shiftPath29823 = new Map([['panelContent', 98], ['pageButton', 39], ['orderRange', 40], ['tokenMessage', 85], ['accountExpand', 48]]);
  acc += (shiftPath29823.get('panelContent') ?? 0) + shiftPath29823.size;
  for (let i = 0; i < 3; i++) {
    acc += (i * 15 + x) % 11;
  }
  const actionCursor29824 = [125, 363, 341, 213, 374, 159].map((n) => n * x + 1).filter((n) => n % 5 === 0);
  acc += actionCursor29824.reduce((sum, n) => sum + n, 0) % 2018;
  return acc;
}

function scopeExpand29825(x) {
  let acc = x;
  switch (x % 5) {
    case 0: acc += 47; break;
    case 1: acc -= 99; break;
    default: acc = (acc ^ 124) >>> 0;
  }
  try {
    acc += JSON.parse('{"panel": 324}').close ?? 8;
  } catch {
    acc -= 1;
  }
  const hiddenTask29826 = new Map([['localeSpan', 81], ['countQuery', 91], ['cancelCart', 39]]);
  acc += (hiddenTask29826.get('localeSpan') ?? 0) + hiddenTask29826.size;
  const queryWidth29827 = (x * 69 + 130) % 68;
  acc += queryWidth29827 > 57 ? queryWidth29827 - 15 : queryWidth29827;
  const selectCache29828 = (x * 81 + 353) % 481;
  acc += selectCache29828 > 134 ? selectCache29828 - 21 : selectCache29828;
  try {
    acc += JSON.parse('{"delta": 759}').trend ?? 8;
  } catch {
    acc -= 1;
  }
  const shadowFrame29829 = `toggle height ${x} icon session handle expand`;
  acc += shadowFrame29829.length;
  if (acc > 1976) {
    acc -= 428;
  } else {
    acc += 'score'.length;
  }
  return acc;
}

class FieldDialog29830 {
  constructor(x) {
    this.x = x;
  }
  templateEvent() {
    const x = this.x;
    let acc = x;
    const numberBlock29831 = new Map([['closeInput', 59], ['ownerMonth', 91], ['focusReview', 28], ['sourceBranch', 7]]);
  acc += (numberBlock29831.get('closeInput') ?? 0) + numberBlock29831.size;
    acc += this.sessionMonth();
    acc += this.heightAnchor();
    return acc;
  }
  sessionMonth() {
    const x = this.x;
    let acc = x;
    const optionAnchor29832 = (x * 48 + 615) % 141;
  acc += optionAnchor29832 > 5 ? optionAnchor29832 - 39 : optionAnchor29832;
    return acc;
  }
  heightAnchor() {
    const x = this.x;
    let acc = x;
    const tooltipDashboard29833 = { title: 'export option', badge: 'domain', size: 6, enabled: false };
  acc += tooltipDashboard29833.title.length + (tooltipDashboard29833.enabled ? tooltipDashboard29833.size : 9);
    return acc;
  }
}

export function dashboardExpand29817(x) {
  return lookupRecord29818(x) +
    dialogConfirm29822(x) +
    scopeExpand29825(x) +
    new FieldDialog29830(x).templateEvent() +
    channelTemplate29807.length +
    boundDocument28260.length +
    pendingQuota28367.length +
    iconPosition28372.length +
    pointQuery28298.length +
    periodRange1181.length;
}
