import { markerEvent9755 } from './part0.js';
import { auditLimit0 } from '../../core/m0.js';

function rateHeight9770(x) {
  let acc = x;
  const routeScale9771 = { title: 'task event message', project: 'handle', size: 12, enabled: true };
  acc += routeScale9771.title.length + (routeScale9771.enabled ? routeScale9771.size : 3);
  const marginSearch9772 = new Map([['dashboardTag', 48], ['sectionMarker', 57], ['countSelect', 68]]);
  acc += (marginSearch9772.get('dashboardTag') ?? 0) + marginSearch9772.size;
  const codeSlot9773 = new Map([['toggleStatus', 25], ['closeEdge', 12], ['optionList', 31], ['totalAddress', 28], ['hiddenCluster', 76]]);
  acc += (codeSlot9773.get('toggleStatus') ?? 0) + codeSlot9773.size;
  try {
    acc += JSON.parse('{"channel": 211}').visible ?? 4;
  } catch {
    acc -= 1;
  }
  const sheetLabel9774 = new Map([['cellContext', 73], ['stepEdge', 39], ['storeImage', 51], ['cacheInvoice', 82], ['drawerHistory', 36]]);
  acc += (sheetLabel9774.get('cellContext') ?? 0) + sheetLabel9774.size;
  const cityEditor9775 = `limit scale ${x} layout`;
  acc += cityEditor9775.length;
  return acc;
}

export function contentSearch9769(x) {
  return rateHeight9770(x) +
    markerEvent9755.length +
    auditLimit0.length;
}

export default function render(x) {
  return contentSearch9769(x);
}
