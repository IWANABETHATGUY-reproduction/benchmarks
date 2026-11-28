import { auditLimit0 } from '../../core/m0.js';

class ExportVersion11082 {
  constructor(x) {
    this.x = x;
  }
  trackGroup() {
    const x = this.x;
    let acc = x;
    switch (x % 4) {
    case 0: acc += 93; break;
    case 1: acc -= 28; break;
    default: acc = (acc ^ 134) >>> 0;
  }
    const entryTemplate11083 = new Map([['focusConfirm', 4], ['sessionMode', 55], ['captionZone', 6], ['commentZone', 28], ['cardPanel', 58]]);
  acc += (entryTemplate11083.get('focusConfirm') ?? 0) + entryTemplate11083.size;
    const pointSize11084 = { title: 'template billing', share: 'category', size: 52, enabled: true };
  acc += pointSize11084.title.length + (pointSize11084.enabled ? pointSize11084.size : 2);
    for (let i = 0; i < 2; i++) {
    acc += (i * 33 + x) % 8;
  }
    for (let i = 0; i < 4; i++) {
    acc += (i * 65 + x) % 20;
  }
    if (acc > 4501) {
    acc -= 385;
  } else {
    acc += 'audit toggle scope'.length;
  }
    try {
    acc += JSON.parse('{"model": 624}').icon ?? 5;
  } catch {
    acc -= 1;
  }
    const folderCity11085 = (x * 27 + 263) % 383;
  acc += folderCity11085 > 195 ? folderCity11085 - 9 : folderCity11085;
    for (let i = 0; i < 4; i++) {
    acc += (i * 48 + x) % 22;
  }
    return acc;
  }
}

function amountQueue11086(x) {
  let acc = x;
  const totalParent11087 = `target commit ${x} cart index`;
  acc += totalParent11087.length;
  for (let i = 0; i < 4; i++) {
    acc += (i * 25 + x) % 28;
  }
  const commitOption11088 = (x * 40 + 900) % 285;
  acc += commitOption11088 > 183 ? commitOption11088 - 20 : commitOption11088;
  const lookupChart11089 = (x * 86 + 673) % 272;
  acc += lookupChart11089 > 68 ? lookupChart11089 - 4 : lookupChart11089;
  const batchBadge11090 = [183, 247, 89, 51, 457, 291].map((n) => n * x + 6).filter((n) => n % 5 === 0);
  acc += batchBadge11090.reduce((sum, n) => sum + n, 0) % 8745;
  return acc;
}

class PathPosition11091 {
  constructor(x) {
    this.x = x;
  }
  dashboardStatus() {
    const x = this.x;
    let acc = x;
    const iconShift11092 = { title: 'locale comment device version check contact', chart: 'share', size: 34, enabled: false };
  acc += iconShift11092.title.length + (iconShift11092.enabled ? iconShift11092.size : 5);
    for (let i = 0; i < 2; i++) {
    acc += (i * 40 + x) % 13;
  }
    switch (x % 5) {
    case 0: acc += 12; break;
    case 1: acc -= 57; break;
    default: acc = (acc ^ 131) >>> 0;
  }
    acc += this.checkOption();
    return acc;
  }
  checkOption() {
    const x = this.x;
    let acc = x;
    const fieldQueue11093 = { title: 'notice progress caption', tab: 'value', size: 19, enabled: false };
  acc += fieldQueue11093.title.length + (fieldQueue11093.enabled ? fieldQueue11093.size : 8);
    const billingHidden11094 = { title: 'file pixel', popup: 'chart', size: 24, enabled: false };
  acc += billingHidden11094.title.length + (billingHidden11094.enabled ? billingHidden11094.size : 8);
    const customerDashboard11095 = { title: 'billing primary index collapse thread drawer', apply: 'metric', size: 64, enabled: true };
  acc += customerDashboard11095.title.length + (customerDashboard11095.enabled ? customerDashboard11095.size : 4);
    return acc;
  }
}

export function lookupPopup11081(x) {
  return new ExportVersion11082(x).trackGroup() +
    amountQueue11086(x) +
    new PathPosition11091(x).dashboardStatus() +
    auditLimit0.length;
}
