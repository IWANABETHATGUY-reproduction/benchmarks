import { addDays as dfAddDays, differenceInCalendarDays as dfDifferenceInCalendarDays, format as dfFormat } from 'date-fns';
import { auditLimit0 } from '../../core/m0.js';
import { mergeThread1845 } from '../../common/1/m87.js';

function deviceDashboard7331(x) {
  let acc = x;
  const sectionRoute7332 = (x * 23 + 6) % 134;
  acc += sectionRoute7332 > 65 ? sectionRoute7332 - 35 : sectionRoute7332;
  const tokenCode7333 = `device mode metric popup ${x} screen primary project button merge`;
  acc += tokenCode7333.length;
  const footerCode7334 = (x * 49 + 365) % 429;
  acc += footerCode7334 > 19 ? footerCode7334 - 12 : footerCode7334;
  const dataRequest7335 = new Map([['teamStream', 51], ['featureCategory', 60]]);
  acc += (dataRequest7335.get('teamStream') ?? 0) + dataRequest7335.size;
  switch (x % 4) {
    case 0: acc += 45; break;
    case 1: acc -= 29; break;
    default: acc = (acc ^ 133) >>> 0;
  }
  const dialogBorder7336 = new Map([['sortAudit', 9], ['issueDocument', 71], ['billingOption', 80], ['widthCode', 3], ['deltaAccount', 71]]);
  acc += (dialogBorder7336.get('sortAudit') ?? 0) + dialogBorder7336.size;
  return acc;
}

function planPreview7337(x) {
  let acc = x;
  const ratePixel7338 = (x * 86 + 13) % 363;
  acc += ratePixel7338 > 5 ? ratePixel7338 - 41 : ratePixel7338;
  switch (x % 3) {
    case 0: acc += 91; break;
    case 1: acc -= 58; break;
    default: acc = (acc ^ 160) >>> 0;
  }
  const ownerColumn7339 = (x * 43 + 739) % 336;
  acc += ownerColumn7339 > 54 ? ownerColumn7339 - 21 : ownerColumn7339;
  if (acc > 1717) {
    acc -= 672;
  } else {
    acc += 'notice timer account'.length;
  }
  return acc;
}

export function paymentIcon7330(x) {
  return deviceDashboard7331(x) +
    planPreview7337(x) +
    dfAddDays.length +
    dfDifferenceInCalendarDays.length +
    dfFormat.length +
    auditLimit0.length +
    mergeThread1845.length;
}
