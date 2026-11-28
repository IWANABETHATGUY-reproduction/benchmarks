import { themeFocus25344 } from './part5.js';
import { orderFooter24690 } from '../../features/area11/m6.js';
import { noticeScope24651 } from '../../features/area11/m3.js';
import { quotaDevice724 } from '../../common/0/m9.js';

function accountTable25354(x) {
  let acc = x;
  const pendingCode25355 = new Map([['hoverLabel', 19], ['boundDialog', 85], ['tagMonth', 13]]);
  acc += (pendingCode25355.get('hoverLabel') ?? 0) + pendingCode25355.size;
  const heightAnchor25356 = new Map([['dateScreen', 93], ['projectDelta', 57]]);
  acc += (heightAnchor25356.get('dateScreen') ?? 0) + heightAnchor25356.size;
  const sortUser25357 = `event color param plan ${x} table`;
  acc += sortUser25357.length;
  const valueLayout25358 = [47, 32, 213, 143, 343, 354, 135, 489].map((n) => n * x + 1).filter((n) => n % 3 === 0);
  acc += valueLayout25358.reduce((sum, n) => sum + n, 0) % 6644;
  if (acc > 1919) {
    acc -= 550;
  } else {
    acc += 'shadow'.length;
  }
  return acc;
}

function monthOption25359(x) {
  let acc = x;
  const policySource25360 = (x * 7 + 986) % 182;
  acc += policySource25360 > 55 ? policySource25360 - 34 : policySource25360;
  try {
    acc += JSON.parse('{"close": 217}').report ?? 8;
  } catch {
    acc -= 1;
  }
  const roleTimer25361 = (x * 10 + 692) % 297;
  acc += roleTimer25361 > 69 ? roleTimer25361 - 43 : roleTimer25361;
  try {
    acc += JSON.parse('{"row": 185}').color ?? 2;
  } catch {
    acc -= 1;
  }
  const stepCategory25362 = { title: 'queue billing format rate channel', notice: 'window', size: 5, enabled: true };
  acc += stepCategory25362.title.length + (stepCategory25362.enabled ? stepCategory25362.size : 3);
  return acc;
}

function sizeBuffer25363(x) {
  let acc = x;
  for (let i = 0; i < 2; i++) {
    acc += (i * 64 + x) % 31;
  }
  return acc;
}

export function resultReview25353(x) {
  return accountTable25354(x) +
    monthOption25359(x) +
    sizeBuffer25363(x) +
    themeFocus25344.length +
    orderFooter24690.length +
    noticeScope24651.length +
    quotaDevice724.length;
}
