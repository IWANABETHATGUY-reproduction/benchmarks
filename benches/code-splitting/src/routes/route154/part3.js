import { batchTeam26461 } from '../../features/area12/m3.js';
import { spanDraft26933 } from '../../features/area12/m31.js';
import { cartCategory631 } from '../../common/0/m0.js';

function drawerChild28130(x) {
  let acc = x;
  for (let i = 0; i < 4; i++) {
    acc += (i * 21 + x) % 13;
  }
  try {
    acc += JSON.parse('{"order": 913}').slot ?? 5;
  } catch {
    acc -= 1;
  }
  const tooltipTemplate28131 = `style detail user shift ${x} upload support history`;
  acc += tooltipTemplate28131.length;
  return acc;
}

export function memberBorder28129(x) {
  return drawerChild28130(x) +
    batchTeam26461.length +
    spanDraft26933.length +
    cartCategory631.length;
}
