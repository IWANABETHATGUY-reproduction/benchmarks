import { taskQuota24627 } from './m0.js';
import { confirmSlot53 } from '../../core/m3.js';

function customerLink24652(x) {
  let acc = x;
  const reportRow24653 = new Map([['stepPlan', 54], ['recordTrend', 16]]);
  acc += (reportRow24653.get('stepPlan') ?? 0) + reportRow24653.size;
  const monthCategory24654 = { title: 'block payment result template plan', team: 'profile', size: 22, enabled: true };
  acc += monthCategory24654.title.length + (monthCategory24654.enabled ? monthCategory24654.size : 4);
  switch (x % 5) {
    case 0: acc += 75; break;
    case 1: acc -= 39; break;
    default: acc = (acc ^ 52) >>> 0;
  }
  for (let i = 0; i < 3; i++) {
    acc += (i * 57 + x) % 10;
  }
  const userIndex24655 = new Map([['teamCode', 19], ['fileRecord', 37], ['scaleRate', 91], ['iconStream', 64], ['draftVisible', 90]]);
  acc += (userIndex24655.get('teamCode') ?? 0) + userIndex24655.size;
  return acc;
}

export function noticeScope24651(x) {
  return customerLink24652(x) +
    taskQuota24627.length +
    confirmSlot53.length;
}
