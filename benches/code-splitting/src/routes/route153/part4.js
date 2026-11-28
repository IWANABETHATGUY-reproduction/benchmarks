import { ticketSession28030 } from './part5.js';
import { pathWindow26957 } from '../../features/area12/m33.js';
import { headerQuery26418 } from '../../features/area12/m0.js';
import { billingZone26944 } from '../../features/area12/m32.js';
import { auditLimit0 } from '../../core/m0.js';

function boundThread28037(x) {
  let acc = x;
  switch (x % 5) {
    case 0: acc += 38; break;
    case 1: acc -= 19; break;
    default: acc = (acc ^ 215) >>> 0;
  }
  const fieldPending28038 = new Map([['timerDashboard', 12], ['scaleCode', 20], ['contentWorkspace', 68], ['slotPosition', 14], ['summaryCustomer', 37]]);
  acc += (fieldPending28038.get('timerDashboard') ?? 0) + fieldPending28038.size;
  const pointList28039 = `locale chart ${x} track token number flag picker`;
  acc += pointList28039.length;
  const dialogReview28040 = (x * 78 + 113) % 288;
  acc += dialogReview28040 > 75 ? dialogReview28040 - 37 : dialogReview28040;
  const auditVersion28041 = [285, 409, 430, 442].map((n) => n * x + 9).filter((n) => n % 4 === 0);
  acc += auditVersion28041.reduce((sum, n) => sum + n, 0) % 8482;
  for (let i = 0; i < 4; i++) {
    acc += (i * 27 + x) % 7;
  }
  for (let i = 0; i < 3; i++) {
    acc += (i * 38 + x) % 28;
  }
  return acc;
}

function numberCity28042(x) {
  let acc = x;
  const batchTag28043 = (x * 50 + 575) % 29;
  acc += batchTag28043 > 148 ? batchTag28043 - 49 : batchTag28043;
  switch (x % 3) {
    case 0: acc += 4; break;
    case 1: acc -= 89; break;
    default: acc = (acc ^ 216) >>> 0;
  }
  const checkCancel28044 = new Map([['numberItem', 17], ['positionLoader', 64], ['entryChannel', 88], ['heightUpload', 93]]);
  acc += (checkCancel28044.get('numberItem') ?? 0) + checkCancel28044.size;
  if (acc > 4868) {
    acc -= 532;
  } else {
    acc += 'margin'.length;
  }
  switch (x % 3) {
    case 0: acc += 5; break;
    case 1: acc -= 56; break;
    default: acc = (acc ^ 100) >>> 0;
  }
  return acc;
}

export function periodSeries28036(x) {
  return boundThread28037(x) +
    numberCity28042(x) +
    ticketSession28030.length +
    pathWindow26957.length +
    headerQuery26418.length +
    billingZone26944.length +
    auditLimit0.length;
}
