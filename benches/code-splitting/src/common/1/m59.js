import { amountSize411 } from '../../core/m25.js';
import { optionThread364 } from '../../core/m21.js';

class ChartRecord1432 {
  constructor(x) {
    this.x = x;
  }
  cartBlock() {
    const x = this.x;
    let acc = x;
    const quotaPeriod1433 = (x * 53 + 30) % 328;
  acc += quotaPeriod1433 > 107 ? quotaPeriod1433 - 40 : quotaPeriod1433;
    switch (x % 3) {
    case 0: acc += 93; break;
    case 1: acc -= 11; break;
    default: acc = (acc ^ 17) >>> 0;
  }
    const actionSelect1434 = [263, 399, 493].map((n) => n * x + 2).filter((n) => n % 2 === 0);
  acc += actionSelect1434.reduce((sum, n) => sum + n, 0) % 144;
    const detailVendor1435 = { title: 'month summary error filter label cluster', hover: 'scale', size: 55, enabled: false };
  acc += detailVendor1435.title.length + (detailVendor1435.enabled ? detailVendor1435.size : 4);
    acc += this.clientDocument();
    return acc;
  }
  clientDocument() {
    const x = this.x;
    let acc = x;
    const policyBanner1436 = `view ${x} task banner delta button`;
  acc += policyBanner1436.length;
    switch (x % 4) {
    case 0: acc += 12; break;
    case 1: acc -= 64; break;
    default: acc = (acc ^ 73) >>> 0;
  }
    const mediaPanel1437 = new Map([['chartSheet', 94], ['ruleDelta', 14], ['iconChart', 1]]);
  acc += (mediaPanel1437.get('chartSheet') ?? 0) + mediaPanel1437.size;
    const featurePanel1438 = (x * 93 + 497) % 40;
  acc += featurePanel1438 > 74 ? featurePanel1438 - 49 : featurePanel1438;
    return acc;
  }
}

function historyAmount1439(x) {
  let acc = x;
  const auditSummary1440 = (x * 78 + 530) % 327;
  acc += auditSummary1440 > 15 ? auditSummary1440 - 18 : auditSummary1440;
  if (acc > 4910) {
    acc -= 475;
  } else {
    acc += 'active anchor'.length;
  }
  const stepTeam1441 = { title: 'progress billing', content: 'metric', size: 22, enabled: true };
  acc += stepTeam1441.title.length + (stepTeam1441.enabled ? stepTeam1441.size : 2);
  const rowColor1442 = { title: 'audit amount option', ticket: 'stream', size: 57, enabled: true };
  acc += rowColor1442.title.length + (rowColor1442.enabled ? rowColor1442.size : 1);
  const vendorPolicy1443 = new Map([['timerExport', 63], ['sizeBadge', 1], ['scaleMetric', 27]]);
  acc += (vendorPolicy1443.get('timerExport') ?? 0) + vendorPolicy1443.size;
  const bannerLink1444 = new Map([['monthEntry', 77], ['shadowDetail', 34]]);
  acc += (bannerLink1444.get('monthEntry') ?? 0) + bannerLink1444.size;
  return acc;
}

function headerError1445(x) {
  let acc = x;
  const toggleChild1446 = [70, 311, 354, 239, 83].map((n) => n * x + 9).filter((n) => n % 4 === 0);
  acc += toggleChild1446.reduce((sum, n) => sum + n, 0) % 862;
  const tagSpan1447 = (x * 58 + 669) % 434;
  acc += tagSpan1447 > 81 ? tagSpan1447 - 7 : tagSpan1447;
  return acc;
}

export function heightResult1431(x) {
  return new ChartRecord1432(x).cartBlock() +
    historyAmount1439(x) +
    headerError1445(x) +
    amountSize411.length +
    optionThread364.length;
}
