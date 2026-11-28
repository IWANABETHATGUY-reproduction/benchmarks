import { actionHeader12457 } from '../../features/area4/m6.js';
import { buttonConfig12381 } from '../../features/area4/m1.js';
import { groupContact12372 } from '../../features/area4/m0.js';
import { trackNotice12471 } from '../../features/area4/m7.js';
import { drawerMargin665 } from '../../common/0/m5.js';
import { storeDraft395 } from '../../core/m23.js';

function deltaChannel13803(x) {
  let acc = x;
  const flagNumber13804 = new Map([['projectChart', 59], ['dialogOrder', 71], ['contactBalance', 44], ['codeList', 5]]);
  acc += (flagNumber13804.get('projectChart') ?? 0) + flagNumber13804.size;
  const expandAddress13805 = { title: 'cache chart', anchor: 'count', size: 22, enabled: true };
  acc += expandAddress13805.title.length + (expandAddress13805.enabled ? expandAddress13805.size : 7);
  if (acc > 2936) {
    acc -= 161;
  } else {
    acc += 'setting display slot primary'.length;
  }
  const teamLookup13806 = `cluster ${x} summary pixel index`;
  acc += teamLookup13806.length;
  for (let i = 0; i < 4; i++) {
    acc += (i * 28 + x) % 19;
  }
  const searchFocus13807 = [245, 337, 85, 361, 304, 29, 210].map((n) => n * x + 9).filter((n) => n % 5 === 0);
  acc += searchFocus13807.reduce((sum, n) => sum + n, 0) % 7177;
  const historyError13808 = [30, 271, 455, 74, 443].map((n) => n * x + 1).filter((n) => n % 2 === 0);
  acc += historyError13808.reduce((sum, n) => sum + n, 0) % 5052;
  return acc;
}

export function threadAccount13802(x) {
  return deltaChannel13803(x) +
    actionHeader12457.length +
    buttonConfig12381.length +
    groupContact12372.length +
    trackNotice12471.length +
    drawerMargin665.length +
    storeDraft395.length;
}
