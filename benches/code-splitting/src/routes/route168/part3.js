import { checkAccount30561 } from './part4.js';
import { accountMetric29926 } from '../../features/area14/m3.js';
import { targetCursor30067 } from '../../features/area14/m14.js';
import { totalUpload640 } from '../../common/0/m1.js';

function themeNotice30569(x) {
  let acc = x;
  const selectSpan30570 = new Map([['slotView', 71], ['draftValue', 23]]);
  acc += (selectSpan30570.get('slotView') ?? 0) + selectSpan30570.size;
  const selectDate30571 = `point cart ${x} notice account option sort window`;
  acc += selectDate30571.length;
  const clientOrder30572 = (x * 47 + 348) % 44;
  acc += clientOrder30572 > 40 ? clientOrder30572 - 17 : clientOrder30572;
  const messageWorkspace30573 = [16, 235, 352, 444, 297, 258, 40, 475].map((n) => n * x + 5).filter((n) => n % 4 === 0);
  acc += messageWorkspace30573.reduce((sum, n) => sum + n, 0) % 4177;
  return acc;
}

function shadowLimit30574(x) {
  let acc = x;
  if (acc > 183) {
    acc -= 529;
  } else {
    acc += 'request tab flag'.length;
  }
  return acc;
}

export function editorEntry30568(x) {
  return themeNotice30569(x) +
    shadowLimit30574(x) +
    checkAccount30561.length +
    accountMetric29926.length +
    targetCursor30067.length +
    totalUpload640.length;
}
