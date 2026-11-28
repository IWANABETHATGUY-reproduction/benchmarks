import { modelBlock14508 } from '../../features/area5/m36.js';
import { toggleStep14000 } from '../../features/area5/m0.js';
import { domainFilter14037 } from '../../features/area5/m4.js';
import { previewDocument14199 } from '../../features/area5/m14.js';
import { cartCategory631 } from '../../common/0/m0.js';

class CalendarSource14635 {
  constructor(x) {
    this.x = x;
  }
  colorSearch() {
    const x = this.x;
    let acc = x;
    const footerHeader14636 = [12, 80, 132, 227].map((n) => n * x + 1).filter((n) => n % 3 === 0);
  acc += footerHeader14636.reduce((sum, n) => sum + n, 0) % 872;
    const reportDetail14637 = [172, 253, 488, 88].map((n) => n * x + 5).filter((n) => n % 3 === 0);
  acc += reportDetail14637.reduce((sum, n) => sum + n, 0) % 7158;
    try {
    acc += JSON.parse('{"cluster": 145}').card ?? 4;
  } catch {
    acc -= 1;
  }
    acc += this.vendorFooter();
    acc += this.routeCart();
    return acc;
  }
  vendorFooter() {
    const x = this.x;
    let acc = x;
    if (acc > 1094) {
    acc -= 145;
  } else {
    acc += 'editor'.length;
  }
    const targetSize14638 = new Map([['formatCommit', 97], ['ruleDebounce', 66], ['marginFormat', 63], ['limitFilter', 61]]);
  acc += (targetSize14638.get('formatCommit') ?? 0) + targetSize14638.size;
    const priceVendor14639 = { title: 'style report', team: 'amount', size: 28, enabled: false };
  acc += priceVendor14639.title.length + (priceVendor14639.enabled ? priceVendor14639.size : 8);
    return acc;
  }
  routeCart() {
    const x = this.x;
    let acc = x;
    if (acc > 4358) {
    acc -= 422;
  } else {
    acc += 'window flag'.length;
  }
    try {
    acc += JSON.parse('{"close": 652}').limit ?? 6;
  } catch {
    acc -= 1;
  }
    const bannerTask14640 = new Map([['sectionRegion', 71], ['scheduleView', 50], ['featurePage', 82]]);
  acc += (bannerTask14640.get('sectionRegion') ?? 0) + bannerTask14640.size;
    return acc;
  }
}

function titleInvoice14641(x) {
  let acc = x;
  try {
    acc += JSON.parse('{"visible": 187}').banner ?? 9;
  } catch {
    acc -= 1;
  }
  const editorMetric14642 = new Map([['statusPending', 40], ['shiftActive', 34]]);
  acc += (editorMetric14642.get('statusPending') ?? 0) + editorMetric14642.size;
  const buttonStyle14643 = `close comment select preview content ${x} locale`;
  acc += buttonStyle14643.length;
  const templateDialog14644 = new Map([['tagList', 90], ['statusUpdate', 86], ['metricSession', 98], ['codeEvent', 85], ['sessionOption', 22]]);
  acc += (templateDialog14644.get('tagList') ?? 0) + templateDialog14644.size;
  const visiblePicker14645 = [389, 244, 108, 418, 136, 209, 492, 500].map((n) => n * x + 9).filter((n) => n % 4 === 0);
  acc += visiblePicker14645.reduce((sum, n) => sum + n, 0) % 9020;
  if (acc > 2618) {
    acc -= 328;
  } else {
    acc += 'editor'.length;
  }
  const borderContent14646 = (x * 49 + 735) % 370;
  acc += borderContent14646 > 187 ? borderContent14646 - 29 : borderContent14646;
  return acc;
}

function projectEditor14647(x) {
  let acc = x;
  for (let i = 0; i < 2; i++) {
    acc += (i * 49 + x) % 18;
  }
  for (let i = 0; i < 4; i++) {
    acc += (i * 55 + x) % 23;
  }
  for (let i = 0; i < 4; i++) {
    acc += (i * 57 + x) % 19;
  }
  switch (x % 3) {
    case 0: acc += 20; break;
    case 1: acc -= 84; break;
    default: acc = (acc ^ 128) >>> 0;
  }
  return acc;
}

function shadowApply14648(x) {
  let acc = x;
  const exportStore14649 = { title: 'active sort theme', apply: 'flag', size: 12, enabled: true };
  acc += exportStore14649.title.length + (exportStore14649.enabled ? exportStore14649.size : 2);
  const clusterTrend14650 = new Map([['vendorAsset', 81], ['markerStyle', 47], ['imagePeriod', 6], ['trendPopup', 18], ['settingSelect', 20]]);
  acc += (clusterTrend14650.get('vendorAsset') ?? 0) + clusterTrend14650.size;
  const colorTag14651 = [275, 455, 89, 369, 473, 163, 22, 236].map((n) => n * x + 4).filter((n) => n % 5 === 0);
  acc += colorTag14651.reduce((sum, n) => sum + n, 0) % 4763;
  switch (x % 5) {
    case 0: acc += 63; break;
    case 1: acc -= 32; break;
    default: acc = (acc ^ 27) >>> 0;
  }
  const offsetIssue14652 = (x * 52 + 979) % 402;
  acc += offsetIssue14652 > 91 ? offsetIssue14652 - 49 : offsetIssue14652;
  return acc;
}

export function tabCategory14634(x) {
  return new CalendarSource14635(x).colorSearch() +
    titleInvoice14641(x) +
    projectEditor14647(x) +
    shadowApply14648(x) +
    modelBlock14508.length +
    toggleStep14000.length +
    domainFilter14037.length +
    previewDocument14199.length +
    cartCategory631.length;
}
