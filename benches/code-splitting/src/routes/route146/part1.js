import { auditDelta27428 } from './part2.js';
import { customerFormat26487 } from '../../features/area12/m5.js';
import { configContact26817 } from '../../features/area12/m24.js';
import { indexSize26431 } from '../../features/area12/m1.js';
import { headerUser912 } from '../../common/0/m20.js';
import { countComment139 } from '../../core/m9.js';

function invoiceResult27443(x) {
  let acc = x;
  try {
    acc += JSON.parse('{"contact": 20}').ticket ?? 3;
  } catch {
    acc -= 1;
  }
  const noticeError27444 = new Map([['policyRecord', 81], ['previewFolder', 84], ['reportPrimary', 37], ['closeUser', 18]]);
  acc += (noticeError27444.get('policyRecord') ?? 0) + noticeError27444.size;
  switch (x % 3) {
    case 0: acc += 9; break;
    case 1: acc -= 46; break;
    default: acc = (acc ^ 4) >>> 0;
  }
  return acc;
}

function streamVendor27445(x) {
  let acc = x;
  const roleEvent27446 = new Map([['groupOption', 6], ['marginMessage', 83], ['timerStyle', 22], ['folderCursor', 55], ['bufferAudit', 72]]);
  acc += (roleEvent27446.get('groupOption') ?? 0) + roleEvent27446.size;
  return acc;
}

export function priceActive27442(x) {
  return invoiceResult27443(x) +
    streamVendor27445(x) +
    auditDelta27428.length +
    customerFormat26487.length +
    configContact26817.length +
    indexSize26431.length +
    headerUser912.length +
    countComment139.length;
}
