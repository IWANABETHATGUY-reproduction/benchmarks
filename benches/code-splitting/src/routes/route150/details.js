import { batchTeam26461 } from '../../features/area12/m3.js';
import { headerQuery26418 } from '../../features/area12/m0.js';

function quotaInput27764(x) {
  let acc = x;
  for (let i = 0; i < 4; i++) {
    acc += (i * 47 + x) % 28;
  }
  if (acc > 4833) {
    acc -= 373;
  } else {
    acc += 'target pending tooltip'.length;
  }
  const valueBadge27765 = (x * 36 + 217) % 209;
  acc += valueBadge27765 > 167 ? valueBadge27765 - 25 : valueBadge27765;
  const customerModal27766 = { title: 'profile anchor size', icon: 'plan', size: 12, enabled: false };
  acc += customerModal27766.title.length + (customerModal27766.enabled ? customerModal27766.size : 9);
  for (let i = 0; i < 3; i++) {
    acc += (i * 29 + x) % 14;
  }
  const menuExpand27767 = new Map([['regionWidth', 83], ['commitConfirm', 76], ['accountTitle', 51]]);
  acc += (menuExpand27767.get('regionWidth') ?? 0) + menuExpand27767.size;
  return acc;
}

export function scheduleSeries27763(x) {
  return quotaInput27764(x) +
    batchTeam26461.length +
    headerQuery26418.length;
}
