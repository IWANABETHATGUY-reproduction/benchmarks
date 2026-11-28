import { modeParam24416 } from './part4.js';
import { imageDebounce22984 } from '../../features/area10/m10.js';
import { commitDelta22870 } from '../../features/area10/m5.js';

function layoutMedia24431(x) {
  let acc = x;
  const ticketMode24432 = new Map([['memberBanner', 3], ['invoiceCart', 80], ['reviewTicket', 34], ['issueLimit', 94]]);
  acc += (ticketMode24432.get('memberBanner') ?? 0) + ticketMode24432.size;
  for (let i = 0; i < 4; i++) {
    acc += (i * 56 + x) % 29;
  }
  switch (x % 5) {
    case 0: acc += 62; break;
    case 1: acc -= 31; break;
    default: acc = (acc ^ 170) >>> 0;
  }
  const formatLookup24433 = { title: 'query code rule hidden range', search: 'thread', size: 29, enabled: false };
  acc += formatLookup24433.title.length + (formatLookup24433.enabled ? formatLookup24433.size : 6);
  switch (x % 4) {
    case 0: acc += 73; break;
    case 1: acc -= 51; break;
    default: acc = (acc ^ 141) >>> 0;
  }
  for (let i = 0; i < 3; i++) {
    acc += (i * 12 + x) % 9;
  }
  switch (x % 4) {
    case 0: acc += 6; break;
    case 1: acc -= 3; break;
    default: acc = (acc ^ 96) >>> 0;
  }
  return acc;
}

function activePayment24434(x) {
  let acc = x;
  const primaryMerge24435 = `mode flag column ${x} status`;
  acc += primaryMerge24435.length;
  if (acc > 4046) {
    acc -= 165;
  } else {
    acc += 'event expand child'.length;
  }
  const entryOrder24436 = (x * 7 + 165) % 455;
  acc += entryOrder24436 > 119 ? entryOrder24436 - 43 : entryOrder24436;
  const spanMember24437 = [368, 302, 59, 105].map((n) => n * x + 8).filter((n) => n % 2 === 0);
  acc += spanMember24437.reduce((sum, n) => sum + n, 0) % 9481;
  const tagMetric24438 = [356, 352, 30, 341, 45, 47, 390, 208].map((n) => n * x + 6).filter((n) => n % 3 === 0);
  acc += tagMetric24438.reduce((sum, n) => sum + n, 0) % 3007;
  const sizeBalance24439 = new Map([['styleStep', 65], ['sampleView', 12], ['projectOwner', 4], ['imageTitle', 84], ['styleComment', 25]]);
  acc += (sizeBalance24439.get('styleStep') ?? 0) + sizeBalance24439.size;
  for (let i = 0; i < 2; i++) {
    acc += (i * 72 + x) % 16;
  }
  const shiftScope24440 = new Map([['branchShadow', 40], ['roleSetting', 6], ['profileStream', 92]]);
  acc += (shiftScope24440.get('branchShadow') ?? 0) + shiftScope24440.size;
  const orderTag24441 = { title: 'amount document button size model', tooltip: 'mode', size: 35, enabled: true };
  acc += orderTag24441.title.length + (orderTag24441.enabled ? orderTag24441.size : 1);
  return acc;
}

function debounceLocale24442(x) {
  let acc = x;
  const sheetComment24443 = [154, 217, 47, 282, 372].map((n) => n * x + 8).filter((n) => n % 5 === 0);
  acc += sheetComment24443.reduce((sum, n) => sum + n, 0) % 1977;
  switch (x % 4) {
    case 0: acc += 78; break;
    case 1: acc -= 44; break;
    default: acc = (acc ^ 3) >>> 0;
  }
  if (acc > 1024) {
    acc -= 593;
  } else {
    acc += 'buffer series'.length;
  }
  if (acc > 3788) {
    acc -= 297;
  } else {
    acc += 'summary child zone event'.length;
  }
  if (acc > 648) {
    acc -= 164;
  } else {
    acc += 'date column route'.length;
  }
  const addressCluster24444 = [386, 312, 218].map((n) => n * x + 5).filter((n) => n % 5 === 0);
  acc += addressCluster24444.reduce((sum, n) => sum + n, 0) % 8193;
  return acc;
}

function limitPlan24445(x) {
  let acc = x;
  const frameDraft24446 = `hover request ${x} share sample`;
  acc += frameDraft24446.length;
  return acc;
}

export function shareSource24430(x) {
  return layoutMedia24431(x) +
    activePayment24434(x) +
    debounceLocale24442(x) +
    limitPlan24445(x) +
    modeParam24416.length +
    imageDebounce22984.length +
    commitDelta22870.length;
}
