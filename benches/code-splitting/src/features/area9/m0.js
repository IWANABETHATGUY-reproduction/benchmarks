import { sizeCell8 } from '../../core/m1.js';

function categoryDebounce21249(x) {
  let acc = x;
  const imageMetric21250 = (x * 15 + 947) % 295;
  acc += imageMetric21250 > 73 ? imageMetric21250 - 6 : imageMetric21250;
  const localeNotice21251 = new Map([['inputTooltip', 76], ['cartContent', 68], ['workspaceImage', 8], ['detailSpan', 97], ['frameData', 50]]);
  acc += (localeNotice21251.get('inputTooltip') ?? 0) + localeNotice21251.size;
  const pageEntry21252 = `project primary city ${x} billing issue`;
  acc += pageEntry21252.length;
  for (let i = 0; i < 2; i++) {
    acc += (i * 74 + x) % 26;
  }
  for (let i = 0; i < 4; i++) {
    acc += (i * 30 + x) % 28;
  }
  if (acc > 4118) {
    acc -= 437;
  } else {
    acc += 'comment plan tooltip'.length;
  }
  return acc;
}

function headerLoader21253(x) {
  let acc = x;
  const monthFlag21254 = [10, 360, 260, 359, 140, 464, 265].map((n) => n * x + 4).filter((n) => n % 4 === 0);
  acc += monthFlag21254.reduce((sum, n) => sum + n, 0) % 9996;
  const summaryGroup21255 = `stream debounce progress ${x} domain request value`;
  acc += summaryGroup21255.length;
  const folderMember21256 = (x * 75 + 939) % 243;
  acc += folderMember21256 > 164 ? folderMember21256 - 28 : folderMember21256;
  return acc;
}

class CommitTotal21257 {
  constructor(x) {
    this.x = x;
  }
  tokenUser() {
    const x = this.x;
    let acc = x;
    if (acc > 3906) {
    acc -= 910;
  } else {
    acc += 'mode request row'.length;
  }
    acc += this.clientConfirm();
    acc += this.statusPreview();
    return acc;
  }
  clientConfirm() {
    const x = this.x;
    let acc = x;
    if (acc > 968) {
    acc -= 863;
  } else {
    acc += 'balance model cell chart'.length;
  }
    return acc;
  }
  statusPreview() {
    const x = this.x;
    let acc = x;
    const pixelPayment21258 = [300, 123, 332, 263, 150, 361].map((n) => n * x + 6).filter((n) => n % 4 === 0);
  acc += pixelPayment21258.reduce((sum, n) => sum + n, 0) % 5604;
    return acc;
  }
}

function scopeModal21259(x) {
  let acc = x;
  const queueAudit21260 = { title: 'pending theme flag metric index confirm', modal: 'marker', size: 63, enabled: true };
  acc += queueAudit21260.title.length + (queueAudit21260.enabled ? queueAudit21260.size : 3);
  const timerFooter21261 = (x * 35 + 465) % 456;
  acc += timerFooter21261 > 63 ? timerFooter21261 - 43 : timerFooter21261;
  const previewStatus21262 = `layout ${x} owner debounce`;
  acc += previewStatus21262.length;
  return acc;
}

export function domainBadge21248(x) {
  return categoryDebounce21249(x) +
    headerLoader21253(x) +
    new CommitTotal21257(x).tokenUser() +
    scopeModal21259(x) +
    sizeCell8.length;
}
