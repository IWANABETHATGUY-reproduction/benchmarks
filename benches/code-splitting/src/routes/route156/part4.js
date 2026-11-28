import { codeRequest28863 } from './part5.js';
import { rangePolicy28427 } from '../../features/area13/m9.js';
import { projectSearch28433 } from '../../features/area13/m11.js';
import { boundDocument28260 } from '../../features/area13/m0.js';
import { totalUpload640 } from '../../common/0/m1.js';
import { auditLimit0 } from '../../core/m0.js';

class ChartMetric28877 {
  constructor(x) {
    this.x = x;
  }
  cartItem() {
    const x = this.x;
    let acc = x;
    switch (x % 3) {
    case 0: acc += 34; break;
    case 1: acc -= 43; break;
    default: acc = (acc ^ 192) >>> 0;
  }
    acc += this.widthFeature();
    acc += this.parentScope();
    return acc;
  }
  widthFeature() {
    const x = this.x;
    let acc = x;
    const tabExport28878 = (x * 3 + 327) % 468;
  acc += tabExport28878 > 148 ? tabExport28878 - 6 : tabExport28878;
    return acc;
  }
  parentScope() {
    const x = this.x;
    let acc = x;
    try {
    acc += JSON.parse('{"device": 191}').document ?? 6;
  } catch {
    acc -= 1;
  }
    return acc;
  }
}

function pathSelect28879(x) {
  let acc = x;
  const digestIssue28880 = { title: 'export pending support', setting: 'frame', size: 46, enabled: false };
  acc += digestIssue28880.title.length + (digestIssue28880.enabled ? digestIssue28880.size : 2);
  const cartChart28881 = `dashboard frame height ${x} preview stream cluster mode`;
  acc += cartChart28881.length;
  const captionFormat28882 = `marker lookup ${x} preview record`;
  acc += captionFormat28882.length;
  const requestShadow28883 = [257, 93, 291].map((n) => n * x + 2).filter((n) => n % 5 === 0);
  acc += requestShadow28883.reduce((sum, n) => sum + n, 0) % 3376;
  const draftPage28884 = `theme ${x} batch feature theme mode plan`;
  acc += draftPage28884.length;
  try {
    acc += JSON.parse('{"query": 531}').account ?? 6;
  } catch {
    acc -= 1;
  }
  try {
    acc += JSON.parse('{"version": 51}').client ?? 9;
  } catch {
    acc -= 1;
  }
  return acc;
}

function loaderToken28885(x) {
  let acc = x;
  const vendorActive28886 = new Map([['imageMember', 16], ['dataStyle', 91], ['customerButton', 98], ['rangeStyle', 60]]);
  acc += (vendorActive28886.get('imageMember') ?? 0) + vendorActive28886.size;
  const indexMetric28887 = new Map([['inputMenu', 2], ['optionMedia', 68], ['auditShare', 0], ['settingBadge', 30]]);
  acc += (indexMetric28887.get('inputMenu') ?? 0) + indexMetric28887.size;
  switch (x % 4) {
    case 0: acc += 25; break;
    case 1: acc -= 93; break;
    default: acc = (acc ^ 185) >>> 0;
  }
  const pixelSlot28888 = { title: 'hover pixel customer edge commit progress', icon: 'icon', size: 30, enabled: false };
  acc += pixelSlot28888.title.length + (pixelSlot28888.enabled ? pixelSlot28888.size : 2);
  for (let i = 0; i < 2; i++) {
    acc += (i * 21 + x) % 8;
  }
  const supportAction28889 = { title: 'scope context step query feature banner', sort: 'quota', size: 13, enabled: true };
  acc += supportAction28889.title.length + (supportAction28889.enabled ? supportAction28889.size : 3);
  const searchContact28890 = [243, 322, 117, 45, 291, 290, 204, 357].map((n) => n * x + 2).filter((n) => n % 2 === 0);
  acc += searchContact28890.reduce((sum, n) => sum + n, 0) % 8193;
  return acc;
}

function collapseEvent28891(x) {
  let acc = x;
  const footerPayment28892 = [452, 299, 337, 111].map((n) => n * x + 5).filter((n) => n % 5 === 0);
  acc += footerPayment28892.reduce((sum, n) => sum + n, 0) % 5953;
  const issueSlot28893 = { title: 'slot collapse scope', range: 'score', size: 49, enabled: true };
  acc += issueSlot28893.title.length + (issueSlot28893.enabled ? issueSlot28893.size : 5);
  const pickerScreen28894 = { title: 'domain close batch', calendar: 'city', size: 1, enabled: true };
  acc += pickerScreen28894.title.length + (pickerScreen28894.enabled ? pickerScreen28894.size : 3);
  return acc;
}

export function columnSchedule28876(x) {
  return new ChartMetric28877(x).cartItem() +
    pathSelect28879(x) +
    loaderToken28885(x) +
    collapseEvent28891(x) +
    codeRequest28863.length +
    rangePolicy28427.length +
    projectSearch28433.length +
    boundDocument28260.length +
    totalUpload640.length +
    auditLimit0.length;
}
