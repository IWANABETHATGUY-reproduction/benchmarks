import { chartChild30866 } from './part0.js';
import { optionThread364 } from '../../core/m21.js';
import { auditLimit0 } from '../../core/m0.js';

function collapseAnchor30888(x) {
  let acc = x;
  try {
    acc += JSON.parse('{"route": 576}').series ?? 9;
  } catch {
    acc -= 1;
  }
  switch (x % 3) {
    case 0: acc += 98; break;
    case 1: acc -= 92; break;
    default: acc = (acc ^ 42) >>> 0;
  }
  const priceHover30889 = new Map([['reportBilling', 28], ['themeVersion', 42], ['totalScore', 91], ['sheetPreview', 43], ['inputToggle', 78]]);
  acc += (priceHover30889.get('reportBilling') ?? 0) + priceHover30889.size;
  const pendingCursor30890 = { title: 'path amount', apply: 'client', size: 30, enabled: false };
  acc += pendingCursor30890.title.length + (pendingCursor30890.enabled ? pendingCursor30890.size : 6);
  switch (x % 4) {
    case 0: acc += 39; break;
    case 1: acc -= 95; break;
    default: acc = (acc ^ 189) >>> 0;
  }
  const confirmHandle30891 = new Map([['clientCell', 90], ['applyEditor', 29], ['closeProgress', 11], ['dateFormat', 61]]);
  acc += (confirmHandle30891.get('clientCell') ?? 0) + confirmHandle30891.size;
  return acc;
}

export function actionPayment30887(x) {
  return collapseAnchor30888(x) +
    chartChild30866.length +
    optionThread364.length +
    auditLimit0.length;
}

export const loadDetails = () => import('./details.js');

export default function render(x) {
  return actionPayment30887(x);
}
