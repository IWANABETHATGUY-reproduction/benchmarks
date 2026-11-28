import { tagStore8868 } from '../../features/area2/m0.js';
import { roleBorder8978 } from '../../features/area2/m5.js';
import { bannerSeries8970 } from '../../features/area2/m4.js';

function lookupSummary9898(x) {
  let acc = x;
  const headerItem9899 = [100, 461, 190, 424, 302, 471, 144, 442].map((n) => n * x + 2).filter((n) => n % 5 === 0);
  acc += headerItem9899.reduce((sum, n) => sum + n, 0) % 9626;
  const versionHandle9900 = { title: 'balance task quota loader', locale: 'tag', size: 5, enabled: true };
  acc += versionHandle9900.title.length + (versionHandle9900.enabled ? versionHandle9900.size : 5);
  for (let i = 0; i < 4; i++) {
    acc += (i * 21 + x) % 26;
  }
  return acc;
}

class ContentBilling9901 {
  constructor(x) {
    this.x = x;
  }
  markerAction() {
    const x = this.x;
    let acc = x;
    const toggleApply9902 = new Map([['contentMargin', 6], ['documentStatus', 2]]);
  acc += (toggleApply9902.get('contentMargin') ?? 0) + toggleApply9902.size;
    acc += this.pointColor();
    acc += this.tooltipHeight();
    return acc;
  }
  pointColor() {
    const x = this.x;
    let acc = x;
    const searchAudit9903 = { title: 'span locale', layout: 'quota', size: 48, enabled: true };
  acc += searchAudit9903.title.length + (searchAudit9903.enabled ? searchAudit9903.size : 5);
    return acc;
  }
  tooltipHeight() {
    const x = this.x;
    let acc = x;
    const addressView9904 = new Map([['previewCart', 0], ['chartRule', 1], ['hoverClose', 1], ['updateCode', 0]]);
  acc += (addressView9904.get('previewCart') ?? 0) + addressView9904.size;
    return acc;
  }
}

export function parentRegion9897(x) {
  return lookupSummary9898(x) +
    new ContentBilling9901(x).markerAction() +
    tagStore8868.length +
    roleBorder8978.length +
    bannerSeries8970.length;
}
