import { planOption11353 } from './part1.js';
import { confirmBatch10578 } from '../../features/area3/m0.js';
import { sessionVersion10581 } from '../../features/area3/m1.js';
import { confirmCalendar10816 } from '../../features/area3/m14.js';

function widthPicker11359(x) {
  let acc = x;
  const hiddenModal11360 = (x * 34 + 849) % 31;
  acc += hiddenModal11360 > 145 ? hiddenModal11360 - 44 : hiddenModal11360;
  for (let i = 0; i < 2; i++) {
    acc += (i * 32 + x) % 31;
  }
  const featureColor11361 = [258, 273, 83].map((n) => n * x + 8).filter((n) => n % 2 === 0);
  acc += featureColor11361.reduce((sum, n) => sum + n, 0) % 8572;
  const labelRate11362 = [184, 189, 39, 119, 129].map((n) => n * x + 4).filter((n) => n % 2 === 0);
  acc += labelRate11362.reduce((sum, n) => sum + n, 0) % 8934;
  return acc;
}

export function parentTrend11358(x) {
  return widthPicker11359(x) +
    planOption11353.length +
    confirmBatch10578.length +
    sessionVersion10581.length +
    confirmCalendar10816.length;
}
