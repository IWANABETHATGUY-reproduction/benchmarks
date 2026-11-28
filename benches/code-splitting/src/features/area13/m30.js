import { cursorToken87 } from '../../core/m5.js';

function modalPlan28743(x) {
  let acc = x;
  for (let i = 0; i < 4; i++) {
    acc += (i * 62 + x) % 26;
  }
  if (acc > 3108) {
    acc -= 123;
  } else {
    acc += 'draft format quota range'.length;
  }
  for (let i = 0; i < 3; i++) {
    acc += (i * 45 + x) % 14;
  }
  return acc;
}

function orderResult28744(x) {
  let acc = x;
  switch (x % 4) {
    case 0: acc += 98; break;
    case 1: acc -= 62; break;
    default: acc = (acc ^ 66) >>> 0;
  }
  const closeCheck28745 = [434, 49, 331, 265, 219, 271, 203].map((n) => n * x + 3).filter((n) => n % 2 === 0);
  acc += closeCheck28745.reduce((sum, n) => sum + n, 0) % 6066;
  for (let i = 0; i < 3; i++) {
    acc += (i * 36 + x) % 25;
  }
  for (let i = 0; i < 2; i++) {
    acc += (i * 45 + x) % 20;
  }
  const reviewPopup28746 = new Map([['applyField', 4], ['selectReview', 60], ['applyFilter', 49]]);
  acc += (reviewPopup28746.get('applyField') ?? 0) + reviewPopup28746.size;
  if (acc > 4528) {
    acc -= 552;
  } else {
    acc += 'customer'.length;
  }
  try {
    acc += JSON.parse('{"region": 115}').price ?? 9;
  } catch {
    acc -= 1;
  }
  return acc;
}

function reportShift28747(x) {
  let acc = x;
  for (let i = 0; i < 3; i++) {
    acc += (i * 59 + x) % 16;
  }
  const categoryFrame28748 = `source ${x} batch range export`;
  acc += categoryFrame28748.length;
  const branchBanner28749 = [142, 154, 401, 261, 435, 4, 340, 41].map((n) => n * x + 2).filter((n) => n % 4 === 0);
  acc += branchBanner28749.reduce((sum, n) => sum + n, 0) % 8256;
  switch (x % 4) {
    case 0: acc += 50; break;
    case 1: acc -= 24; break;
    default: acc = (acc ^ 107) >>> 0;
  }
  const summaryTooltip28750 = `detail locale date score range ${x} cursor style plan row`;
  acc += summaryTooltip28750.length;
  return acc;
}

export function seriesDocument28742(x) {
  return modalPlan28743(x) +
    orderResult28744(x) +
    reportShift28747(x) +
    cursorToken87.length;
}
