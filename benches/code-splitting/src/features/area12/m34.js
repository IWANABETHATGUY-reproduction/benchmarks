import { eventDisplay156 } from '../../core/m10.js';

function branchOption26967(x) {
  let acc = x;
  if (acc > 2278) {
    acc -= 331;
  } else {
    acc += 'primary'.length;
  }
  const pointExport26968 = { title: 'icon device token', window: 'history', size: 59, enabled: true };
  acc += pointExport26968.title.length + (pointExport26968.enabled ? pointExport26968.size : 5);
  switch (x % 5) {
    case 0: acc += 46; break;
    case 1: acc -= 94; break;
    default: acc = (acc ^ 99) >>> 0;
  }
  return acc;
}

export function dialogClient26966(x) {
  return branchOption26967(x) +
    eventDisplay156.length;
}
