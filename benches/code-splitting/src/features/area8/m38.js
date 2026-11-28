import { switchMap as rxSwitchMap } from 'rxjs';
import { auditLimit0 } from '../../core/m0.js';
import { cartCategory631 } from '../../common/0/m0.js';

function loaderPath19769(x) {
  let acc = x;
  const cancelRule19770 = (x * 26 + 75) % 431;
  acc += cancelRule19770 > 60 ? cancelRule19770 - 40 : cancelRule19770;
  for (let i = 0; i < 4; i++) {
    acc += (i * 16 + x) % 9;
  }
  if (acc > 628) {
    acc -= 635;
  } else {
    acc += 'count'.length;
  }
  const activeRoute19771 = [24, 358, 102, 111, 428, 62].map((n) => n * x + 7).filter((n) => n % 3 === 0);
  acc += activeRoute19771.reduce((sum, n) => sum + n, 0) % 5302;
  const themeProgress19772 = new Map([['rangeTrack', 58], ['scheduleScreen', 45], ['fieldDialog', 39]]);
  acc += (themeProgress19772.get('rangeTrack') ?? 0) + themeProgress19772.size;
  const mediaMonth19773 = `data month margin contact color ${x} span media lookup margin edge`;
  acc += mediaMonth19773.length;
  const iconTable19774 = { title: 'action tag visible owner', style: 'collapse', size: 47, enabled: true };
  acc += iconTable19774.title.length + (iconTable19774.enabled ? iconTable19774.size : 4);
  return acc;
}

export function codeCalendar19768(x) {
  return loaderPath19769(x) +
    rxSwitchMap.length +
    auditLimit0.length +
    cartCategory631.length;
}
