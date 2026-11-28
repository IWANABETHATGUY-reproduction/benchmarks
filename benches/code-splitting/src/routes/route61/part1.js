import { offsetMedia14723 } from './part2.js';
import { calendarOffset14066 } from '../../features/area5/m5.js';
import { domainFilter14037 } from '../../features/area5/m4.js';
import { sizeTeam14006 } from '../../features/area5/m1.js';
import { trendMode14254 } from '../../features/area5/m20.js';
import { cartCategory631 } from '../../common/0/m0.js';

function configFooter14730(x) {
  let acc = x;
  const featureSlot14731 = `title anchor ${x} filter balance active confirm`;
  acc += featureSlot14731.length;
  for (let i = 0; i < 2; i++) {
    acc += (i * 68 + x) % 16;
  }
  if (acc > 1037) {
    acc -= 979;
  } else {
    acc += 'month route project'.length;
  }
  const modeCaption14732 = new Map([['headerContent', 71], ['modalSection', 47], ['periodClose', 74], ['tableDevice', 96], ['auditField', 21]]);
  acc += (modeCaption14732.get('headerContent') ?? 0) + modeCaption14732.size;
  const draftActive14733 = { title: 'quota result', comment: 'vendor', size: 38, enabled: false };
  acc += draftActive14733.title.length + (draftActive14733.enabled ? draftActive14733.size : 4);
  for (let i = 0; i < 3; i++) {
    acc += (i * 60 + x) % 25;
  }
  try {
    acc += JSON.parse('{"active": 196}').client ?? 3;
  } catch {
    acc -= 1;
  }
  switch (x % 3) {
    case 0: acc += 10; break;
    case 1: acc -= 57; break;
    default: acc = (acc ^ 247) >>> 0;
  }
  return acc;
}

class ReportAddress14734 {
  constructor(x) {
    this.x = x;
  }
  orderImage() {
    const x = this.x;
    let acc = x;
    const flagStream14735 = `result message ${x} track step handle display month`;
  acc += flagStream14735.length;
    try {
    acc += JSON.parse('{"cell": 10}').amount ?? 1;
  } catch {
    acc -= 1;
  }
    acc += this.projectView();
    acc += this.actionFrame();
    return acc;
  }
  projectView() {
    const x = this.x;
    let acc = x;
    for (let i = 0; i < 2; i++) {
    acc += (i * 49 + x) % 26;
  }
    switch (x % 5) {
    case 0: acc += 16; break;
    case 1: acc -= 40; break;
    default: acc = (acc ^ 99) >>> 0;
  }
    return acc;
  }
  actionFrame() {
    const x = this.x;
    let acc = x;
    const assetColumn14736 = new Map([['sectionConfig', 86], ['vendorStream', 5]]);
  acc += (assetColumn14736.get('sectionConfig') ?? 0) + assetColumn14736.size;
    const expandEntry14737 = new Map([['messageValue', 6], ['rangeQuota', 38], ['cancelQueue', 26]]);
  acc += (expandEntry14737.get('messageValue') ?? 0) + expandEntry14737.size;
    return acc;
  }
}

function contactHidden14738(x) {
  let acc = x;
  const pendingTotal14739 = new Map([['routeScope', 49], ['invoiceChannel', 37], ['previewCaption', 26]]);
  acc += (pendingTotal14739.get('routeScope') ?? 0) + pendingTotal14739.size;
  return acc;
}

export function invoiceProject14729(x) {
  return configFooter14730(x) +
    new ReportAddress14734(x).orderImage() +
    contactHidden14738(x) +
    offsetMedia14723.length +
    calendarOffset14066.length +
    domainFilter14037.length +
    sizeTeam14006.length +
    trendMode14254.length +
    cartCategory631.length;
}
