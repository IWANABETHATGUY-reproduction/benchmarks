import { balanceRole10835 } from '../../features/area3/m16.js';
import { reviewButton10619 } from '../../features/area3/m4.js';
import { confirmBatch10578 } from '../../features/area3/m0.js';
import { sessionVersion10581 } from '../../features/area3/m1.js';
import { contentUser926 } from '../../common/0/m22.js';

function trendClose11476(x) {
  let acc = x;
  const sortAmount11477 = new Map([['captionRoute', 63], ['emailDashboard', 42], ['buttonFolder', 95], ['taskTab', 14], ['styleMerge', 56]]);
  acc += (sortAmount11477.get('captionRoute') ?? 0) + sortAmount11477.size;
  const planSample11478 = (x * 67 + 498) % 233;
  acc += planSample11478 > 73 ? planSample11478 - 36 : planSample11478;
  const positionAddress11479 = `number ${x} screen audit banner merge`;
  acc += positionAddress11479.length;
  return acc;
}

function themeCategory11480(x) {
  let acc = x;
  const trendTicket11481 = (x * 41 + 356) % 149;
  acc += trendTicket11481 > 167 ? trendTicket11481 - 30 : trendTicket11481;
  try {
    acc += JSON.parse('{"series": 119}').sheet ?? 6;
  } catch {
    acc -= 1;
  }
  for (let i = 0; i < 4; i++) {
    acc += (i * 15 + x) % 13;
  }
  return acc;
}

export function sourceScreen11475(x) {
  return trendClose11476(x) +
    themeCategory11480(x) +
    balanceRole10835.length +
    reviewButton10619.length +
    confirmBatch10578.length +
    sessionVersion10581.length +
    contentUser926.length;
}
