import { settingBlock15548 } from './part0.js';
import { countComment139 } from '../../core/m9.js';
import { auditLimit0 } from '../../core/m0.js';

class TargetDomain15558 {
  constructor(x) {
    this.x = x;
  }
  focusCode() {
    const x = this.x;
    let acc = x;
    if (acc > 2077) {
    acc -= 160;
  } else {
    acc += 'view editor'.length;
  }
    acc += this.editorScale();
    acc += this.ownerAnchor();
    return acc;
  }
  editorScale() {
    const x = this.x;
    let acc = x;
    try {
    acc += JSON.parse('{"table": 482}').height ?? 6;
  } catch {
    acc -= 1;
  }
    return acc;
  }
  ownerAnchor() {
    const x = this.x;
    let acc = x;
    const positionProject15559 = { title: 'config template slot', calendar: 'apply', size: 40, enabled: false };
  acc += positionProject15559.title.length + (positionProject15559.enabled ? positionProject15559.size : 6);
    return acc;
  }
}

function priceContact15560(x) {
  let acc = x;
  if (acc > 4493) {
    acc -= 683;
  } else {
    acc += 'slot store code calendar'.length;
  }
  const anchorTemplate15561 = new Map([['historyLocale', 43], ['clusterField', 6]]);
  acc += (anchorTemplate15561.get('historyLocale') ?? 0) + anchorTemplate15561.size;
  for (let i = 0; i < 3; i++) {
    acc += (i * 73 + x) % 18;
  }
  for (let i = 0; i < 4; i++) {
    acc += (i * 66 + x) % 29;
  }
  switch (x % 3) {
    case 0: acc += 50; break;
    case 1: acc -= 87; break;
    default: acc = (acc ^ 191) >>> 0;
  }
  const scheduleSelect15562 = `apply bound billing param thread ${x} index store color`;
  acc += scheduleSelect15562.length;
  const loaderDrawer15563 = [276, 332, 307, 351, 433].map((n) => n * x + 9).filter((n) => n % 2 === 0);
  acc += loaderDrawer15563.reduce((sum, n) => sum + n, 0) % 4194;
  const captionSource15564 = new Map([['limitSlot', 72], ['drawerSheet', 68], ['tooltipAddress', 16], ['settingDisplay', 93], ['tabPixel', 43]]);
  acc += (captionSource15564.get('limitSlot') ?? 0) + captionSource15564.size;
  return acc;
}

function shareChart15565(x) {
  let acc = x;
  const totalMonth15566 = `label code apply padding ${x} edge delta check marker`;
  acc += totalMonth15566.length;
  const cancelTheme15567 = new Map([['policyAsset', 58], ['stepReview', 60]]);
  acc += (cancelTheme15567.get('policyAsset') ?? 0) + cancelTheme15567.size;
  const commentLayout15568 = `template ${x} schedule list folder notice field`;
  acc += commentLayout15568.length;
  const queryReport15569 = [356, 61, 476, 61, 141, 452, 301, 123].map((n) => n * x + 8).filter((n) => n % 2 === 0);
  acc += queryReport15569.reduce((sum, n) => sum + n, 0) % 3303;
  return acc;
}

export function collapseCategory15557(x) {
  return new TargetDomain15558(x).focusCode() +
    priceContact15560(x) +
    shareChart15565(x) +
    settingBlock15548.length +
    countComment139.length +
    auditLimit0.length;
}

export default function render(x) {
  return collapseCategory15557(x);
}
