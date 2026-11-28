import { headerQuery26418 } from './m0.js';
import { reviewWidth26444 } from './m2.js';
import { auditLimit0 } from '../../core/m0.js';

function debounceDashboard26672(x) {
  let acc = x;
  const optionWindow26673 = [168, 60, 291, 324, 34, 141, 262, 490].map((n) => n * x + 9).filter((n) => n % 3 === 0);
  acc += optionWindow26673.reduce((sum, n) => sum + n, 0) % 6131;
  try {
    acc += JSON.parse('{"format": 327}').limit ?? 7;
  } catch {
    acc -= 1;
  }
  const projectEntry26674 = { title: 'icon code dashboard asset sheet', contact: 'picker', size: 44, enabled: true };
  acc += projectEntry26674.title.length + (projectEntry26674.enabled ? projectEntry26674.size : 4);
  const flagComment26675 = new Map([['cancelDebounce', 4], ['cancelShare', 89], ['styleConfirm', 83], ['assetPayment', 87]]);
  acc += (flagComment26675.get('cancelDebounce') ?? 0) + flagComment26675.size;
  if (acc > 1636) {
    acc -= 971;
  } else {
    acc += 'region parent billing'.length;
  }
  const imageParent26676 = new Map([['regionEmail', 96], ['queryFormat', 92], ['formatSupport', 51]]);
  acc += (imageParent26676.get('regionEmail') ?? 0) + imageParent26676.size;
  return acc;
}

function errorBanner26677(x) {
  let acc = x;
  const countTab26678 = [360, 396, 29, 440, 357, 85, 97].map((n) => n * x + 9).filter((n) => n % 3 === 0);
  acc += countTab26678.reduce((sum, n) => sum + n, 0) % 7377;
  const seriesPolicy26679 = (x * 63 + 298) % 240;
  acc += seriesPolicy26679 > 154 ? seriesPolicy26679 - 1 : seriesPolicy26679;
  return acc;
}

export function panelScreen26671(x) {
  return debounceDashboard26672(x) +
    errorBanner26677(x) +
    headerQuery26418.length +
    reviewWidth26444.length +
    auditLimit0.length;
}
