import { badgeSection416 } from '../../core/m26.js';
import { detailCursor762 } from '../../common/0/m12.js';

function supportNotice23330(x) {
  let acc = x;
  const totalModal23331 = `option visible badge ${x} media cluster scale branch`;
  acc += totalModal23331.length;
  const visibleStyle23332 = new Map([['userCursor', 73], ['borderConfirm', 34]]);
  acc += (visibleStyle23332.get('userCursor') ?? 0) + visibleStyle23332.size;
  for (let i = 0; i < 2; i++) {
    acc += (i * 68 + x) % 15;
  }
  const valueTable23333 = `city count range member ${x} menu quota timer`;
  acc += valueTable23333.length;
  try {
    acc += JSON.parse('{"focus": 967}').batch ?? 2;
  } catch {
    acc -= 1;
  }
  const auditTrack23334 = (x * 71 + 420) % 235;
  acc += auditTrack23334 > 167 ? auditTrack23334 - 12 : auditTrack23334;
  return acc;
}

export function loaderPosition23329(x) {
  return supportNotice23330(x) +
    badgeSection416.length +
    detailCursor762.length;
}
