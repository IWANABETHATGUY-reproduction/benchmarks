import { tagFlag130 } from '../../core/m8.js';

function cartOwner14278(x) {
  let acc = x;
  const accountList14279 = { title: 'frame asset shift detail param', plan: 'cell', size: 40, enabled: false };
  acc += accountList14279.title.length + (accountList14279.enabled ? accountList14279.size : 7);
  const trendWindow14280 = { title: 'action target', store: 'rule', size: 26, enabled: false };
  acc += trendWindow14280.title.length + (trendWindow14280.enabled ? trendWindow14280.size : 8);
  const trackHover14281 = [123, 275, 125, 418, 470, 190, 362].map((n) => n * x + 5).filter((n) => n % 2 === 0);
  acc += trackHover14281.reduce((sum, n) => sum + n, 0) % 4985;
  for (let i = 0; i < 4; i++) {
    acc += (i * 17 + x) % 24;
  }
  return acc;
}

class BorderOffset14282 {
  constructor(x) {
    this.x = x;
  }
  paymentTrack() {
    const x = this.x;
    let acc = x;
    const scaleHidden14283 = [415, 83, 241, 390, 20, 416].map((n) => n * x + 9).filter((n) => n % 5 === 0);
  acc += scaleHidden14283.reduce((sum, n) => sum + n, 0) % 5752;
    const buttonPath14284 = new Map([['memberConfig', 6], ['dataNotice', 13], ['pixelModal', 99], ['scoreDomain', 62]]);
  acc += (buttonPath14284.get('memberConfig') ?? 0) + buttonPath14284.size;
    acc += this.indexChart();
    return acc;
  }
  indexChart() {
    const x = this.x;
    let acc = x;
    const customerIssue14285 = { title: 'series confirm detail confirm plan path', card: 'step', size: 25, enabled: false };
  acc += customerIssue14285.title.length + (customerIssue14285.enabled ? customerIssue14285.size : 3);
    try {
    acc += JSON.parse('{"sort": 595}').frame ?? 2;
  } catch {
    acc -= 1;
  }
    return acc;
  }
}

export function contactView14277(x) {
  return cartOwner14278(x) +
    new BorderOffset14282(x).paymentTrack() +
    tagFlag130.length;
}
