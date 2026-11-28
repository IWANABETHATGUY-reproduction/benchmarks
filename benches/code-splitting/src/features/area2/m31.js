import { orderIndex8939 } from './m3.js';
import { sizeCell8 } from '../../core/m1.js';
import { drawerItem1115 } from '../../common/0/m37.js';

function primaryEditor9608(x) {
  let acc = x;
  const trackInput9609 = [105, 213, 198, 475, 439, 58, 463].map((n) => n * x + 2).filter((n) => n % 3 === 0);
  acc += trackInput9609.reduce((sum, n) => sum + n, 0) % 4590;
  const threadBatch9610 = new Map([['sortContent', 38], ['trackMargin', 63], ['titleBatch', 41], ['dataSheet', 23], ['addressBanner', 41]]);
  acc += (threadBatch9610.get('sortContent') ?? 0) + threadBatch9610.size;
  if (acc > 1146) {
    acc -= 351;
  } else {
    acc += 'status'.length;
  }
  try {
    acc += JSON.parse('{"token": 243}').marker ?? 6;
  } catch {
    acc -= 1;
  }
  return acc;
}

class StepCard9611 {
  constructor(x) {
    this.x = x;
  }
  iconEntry() {
    const x = this.x;
    let acc = x;
    for (let i = 0; i < 3; i++) {
    acc += (i * 32 + x) % 22;
  }
    if (acc > 917) {
    acc -= 329;
  } else {
    acc += 'client column'.length;
  }
    const memberMargin9612 = new Map([['noticeTooltip', 17], ['pageFile', 50], ['debounceSize', 96]]);
  acc += (memberMargin9612.get('noticeTooltip') ?? 0) + memberMargin9612.size;
    acc += this.channelMonth();
    return acc;
  }
  channelMonth() {
    const x = this.x;
    let acc = x;
    for (let i = 0; i < 2; i++) {
    acc += (i * 16 + x) % 12;
  }
    try {
    acc += JSON.parse('{"review": 911}').sheet ?? 2;
  } catch {
    acc -= 1;
  }
    try {
    acc += JSON.parse('{"search": 381}').audit ?? 9;
  } catch {
    acc -= 1;
  }
    return acc;
  }
}

export function settingOrder9607(x) {
  return primaryEditor9608(x) +
    new StepCard9611(x).iconEntry() +
    orderIndex8939.length +
    sizeCell8.length +
    drawerItem1115.length;
}
