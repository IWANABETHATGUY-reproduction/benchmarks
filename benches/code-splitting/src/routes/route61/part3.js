import { dataCaption14653 } from './part4.js';
import { sizeTeam14006 } from '../../features/area5/m1.js';
import { slotHidden14114 } from '../../features/area5/m6.js';
import { domainFilter14037 } from '../../features/area5/m4.js';
import { labelReport886 } from '../../common/0/m19.js';

function rangeSize14710(x) {
  let acc = x;
  const footerVisible14711 = new Map([['pendingDraft', 54], ['fieldOption', 88], ['toggleMenu', 98], ['versionToggle', 63]]);
  acc += (footerVisible14711.get('pendingDraft') ?? 0) + footerVisible14711.size;
  const deltaModel14712 = new Map([['cartQuota', 22], ['checkShift', 73]]);
  acc += (deltaModel14712.get('cartQuota') ?? 0) + deltaModel14712.size;
  const historyTimer14713 = (x * 56 + 632) % 365;
  acc += historyTimer14713 > 124 ? historyTimer14713 - 32 : historyTimer14713;
  return acc;
}

class ResultLoader14714 {
  constructor(x) {
    this.x = x;
  }
  viewMetric() {
    const x = this.x;
    let acc = x;
    const updateToggle14715 = [231, 258, 454].map((n) => n * x + 6).filter((n) => n % 3 === 0);
  acc += updateToggle14715.reduce((sum, n) => sum + n, 0) % 337;
    switch (x % 4) {
    case 0: acc += 9; break;
    case 1: acc -= 54; break;
    default: acc = (acc ^ 66) >>> 0;
  }
    const confirmShare14716 = new Map([['historyBound', 95], ['parentLocale', 26], ['fieldRange', 35], ['linkProgress', 18], ['captionReport', 98]]);
  acc += (confirmShare14716.get('historyBound') ?? 0) + confirmShare14716.size;
    acc += this.cacheConfig();
    return acc;
  }
  cacheConfig() {
    const x = this.x;
    let acc = x;
    try {
    acc += JSON.parse('{"handle": 145}').domain ?? 3;
  } catch {
    acc -= 1;
  }
    const entryRegion14717 = { title: 'active debounce task series', contact: 'path', size: 23, enabled: true };
  acc += entryRegion14717.title.length + (entryRegion14717.enabled ? entryRegion14717.size : 1);
    const buttonBlock14718 = new Map([['paramIssue', 5], ['editorDigest', 10]]);
  acc += (buttonBlock14718.get('paramIssue') ?? 0) + buttonBlock14718.size;
    return acc;
  }
}

class ProjectMessage14719 {
  constructor(x) {
    this.x = x;
  }
  clusterTemplate() {
    const x = this.x;
    let acc = x;
    const indexActive14720 = { title: 'price delta collapse workspace balance queue', marker: 'debounce', size: 50, enabled: false };
  acc += indexActive14720.title.length + (indexActive14720.enabled ? indexActive14720.size : 3);
    acc += this.activePath();
    acc += this.taskLayout();
    return acc;
  }
  activePath() {
    const x = this.x;
    let acc = x;
    const channelPanel14721 = { title: 'ticket record share cache', apply: 'rate', size: 5, enabled: false };
  acc += channelPanel14721.title.length + (channelPanel14721.enabled ? channelPanel14721.size : 6);
    return acc;
  }
  taskLayout() {
    const x = this.x;
    let acc = x;
    const commitDelta14722 = [284, 54, 359].map((n) => n * x + 5).filter((n) => n % 2 === 0);
  acc += commitDelta14722.reduce((sum, n) => sum + n, 0) % 5083;
    return acc;
  }
}

export function cacheDebounce14709(x) {
  return rangeSize14710(x) +
    new ResultLoader14714(x).viewMetric() +
    new ProjectMessage14719(x).clusterTemplate() +
    dataCaption14653.length +
    sizeTeam14006.length +
    slotHidden14114.length +
    domainFilter14037.length +
    labelReport886.length;
}
