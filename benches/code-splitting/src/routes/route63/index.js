import { planDomain14914 } from './part0.js';
import { auditLimit0 } from '../../core/m0.js';
import { folderAsset587 } from '../../core/m38.js';

class FeatureTask14922 {
  constructor(x) {
    this.x = x;
  }
  configSlot() {
    const x = this.x;
    let acc = x;
    const profileTimer14923 = `row collapse flag border ${x} debounce`;
  acc += profileTimer14923.length;
    const windowSetting14924 = `list rule image message session ${x} total`;
  acc += windowSetting14924.length;
    const priceClient14925 = { title: 'payment bound', value: 'channel', size: 36, enabled: false };
  acc += priceClient14925.title.length + (priceClient14925.enabled ? priceClient14925.size : 5);
    const collapseResult14926 = `link ${x} shadow`;
  acc += collapseResult14926.length;
    if (acc > 2775) {
    acc -= 901;
  } else {
    acc += 'view preview parent'.length;
  }
    const seriesImage14927 = [406, 194, 221, 189].map((n) => n * x + 6).filter((n) => n % 4 === 0);
  acc += seriesImage14927.reduce((sum, n) => sum + n, 0) % 3065;
    return acc;
  }
}

export function settingEntry14921(x) {
  return new FeatureTask14922(x).configSlot() +
    planDomain14914.length +
    auditLimit0.length +
    folderAsset587.length;
}

export default function render(x) {
  return settingEntry14921(x);
}
