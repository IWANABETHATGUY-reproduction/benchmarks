import { filter as rxFilter, switchMap as rxSwitchMap, fromEvent as rxFromEvent } from 'rxjs';
import { badgeContact28307 } from './m2.js';
import { fileTheme320 } from '../../core/m19.js';

function orderBanner28855(x) {
  let acc = x;
  if (acc > 4426) {
    acc -= 873;
  } else {
    acc += 'layout icon'.length;
  }
  const eventWidth28856 = { title: 'group link', config: 'message', size: 42, enabled: false };
  acc += eventWidth28856.title.length + (eventWidth28856.enabled ? eventWidth28856.size : 4);
  if (acc > 3068) {
    acc -= 130;
  } else {
    acc += 'digest'.length;
  }
  const handleChart28857 = { title: 'window scale', region: 'trend', size: 44, enabled: false };
  acc += handleChart28857.title.length + (handleChart28857.enabled ? handleChart28857.size : 5);
  for (let i = 0; i < 3; i++) {
    acc += (i * 38 + x) % 21;
  }
  return acc;
}

function primaryCard28858(x) {
  let acc = x;
  try {
    acc += JSON.parse('{"chart": 204}').commit ?? 1;
  } catch {
    acc -= 1;
  }
  for (let i = 0; i < 3; i++) {
    acc += (i * 20 + x) % 31;
  }
  const resultStep28859 = [339, 212, 473, 332, 153, 356, 434].map((n) => n * x + 4).filter((n) => n % 2 === 0);
  acc += resultStep28859.reduce((sum, n) => sum + n, 0) % 567;
  return acc;
}

export function tabDate28854(x) {
  return orderBanner28855(x) +
    primaryCard28858(x) +
    rxFilter.length +
    rxSwitchMap.length +
    rxFromEvent.length +
    badgeContact28307.length +
    fileTheme320.length;
}
