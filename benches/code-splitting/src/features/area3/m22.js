import { fromEvent as rxFromEvent, switchMap as rxSwitchMap } from 'rxjs';
import { itemMerge10737 } from './m8.js';
import { parentEdge430 } from '../../core/m27.js';
import { buttonUpdate653 } from '../../common/0/m3.js';

function widthInvoice10946(x) {
  let acc = x;
  for (let i = 0; i < 3; i++) {
    acc += (i * 3 + x) % 28;
  }
  const pageEmail10947 = (x * 13 + 748) % 494;
  acc += pageEmail10947 > 47 ? pageEmail10947 - 23 : pageEmail10947;
  const totalAudit10948 = new Map([['historyBound', 88], ['ownerMedia', 44]]);
  acc += (totalAudit10948.get('historyBound') ?? 0) + totalAudit10948.size;
  try {
    acc += JSON.parse('{"document": 384}').layout ?? 2;
  } catch {
    acc -= 1;
  }
  const tooltipLink10949 = new Map([['clusterFocus', 31], ['cacheIndex', 85]]);
  acc += (tooltipLink10949.get('clusterFocus') ?? 0) + tooltipLink10949.size;
  return acc;
}

function commentRecord10950(x) {
  let acc = x;
  const formatReview10951 = `pixel pixel support export store ${x} customer icon route`;
  acc += formatReview10951.length;
  const deviceActive10952 = [389, 179, 347, 173].map((n) => n * x + 3).filter((n) => n % 4 === 0);
  acc += deviceActive10952.reduce((sum, n) => sum + n, 0) % 6244;
  const trendFile10953 = [17, 91, 311, 372, 368, 127].map((n) => n * x + 6).filter((n) => n % 5 === 0);
  acc += trendFile10953.reduce((sum, n) => sum + n, 0) % 5283;
  const threadChild10954 = new Map([['categoryImage', 29], ['selectProgress', 39], ['paddingTheme', 8], ['numberFormat', 82], ['monthSetting', 15]]);
  acc += (threadChild10954.get('categoryImage') ?? 0) + threadChild10954.size;
  const draftApply10955 = { title: 'shadow cancel', plan: 'editor', size: 15, enabled: true };
  acc += draftApply10955.title.length + (draftApply10955.enabled ? draftApply10955.size : 8);
  return acc;
}

export function draftPanel10945(x) {
  return widthInvoice10946(x) +
    commentRecord10950(x) +
    rxFromEvent.length +
    rxSwitchMap.length +
    itemMerge10737.length +
    parentEdge430.length +
    buttonUpdate653.length;
}
