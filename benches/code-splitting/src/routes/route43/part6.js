import { windowPath10956 } from '../../features/area3/m23.js';
import { drawerAction10672 } from '../../features/area3/m5.js';
import { confirmBatch10578 } from '../../features/area3/m0.js';
import { sessionVersion10581 } from '../../features/area3/m1.js';

function slotQuery11821(x) {
  let acc = x;
  const cellStatus11822 = { title: 'category row span chart step layout', hidden: 'block', size: 29, enabled: false };
  acc += cellStatus11822.title.length + (cellStatus11822.enabled ? cellStatus11822.size : 6);
  try {
    acc += JSON.parse('{"notice": 333}').audit ?? 9;
  } catch {
    acc -= 1;
  }
  for (let i = 0; i < 4; i++) {
    acc += (i * 65 + x) % 30;
  }
  try {
    acc += JSON.parse('{"merge": 520}').share ?? 5;
  } catch {
    acc -= 1;
  }
  try {
    acc += JSON.parse('{"cache": 184}').check ?? 9;
  } catch {
    acc -= 1;
  }
  const vendorDelete11823 = `buffer order dialog toggle theme ${x} route`;
  acc += vendorDelete11823.length;
  switch (x % 3) {
    case 0: acc += 31; break;
    case 1: acc -= 95; break;
    default: acc = (acc ^ 162) >>> 0;
  }
  return acc;
}

export function customerMember11820(x) {
  return slotQuery11821(x) +
    windowPath10956.length +
    drawerAction10672.length +
    confirmBatch10578.length +
    sessionVersion10581.length;
}
