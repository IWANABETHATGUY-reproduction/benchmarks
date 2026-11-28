import { addDays as dfAddDays, format as dfFormat, endOfMonth as dfEndOfMonth } from 'date-fns';
import { paymentIcon7330 } from './m0.js';
import { windowStore7340 } from './m1.js';
import { spanFooter187 } from '../../core/m12.js';

function teamModel7362(x) {
  let acc = x;
  switch (x % 4) {
    case 0: acc += 16; break;
    case 1: acc -= 85; break;
    default: acc = (acc ^ 67) >>> 0;
  }
  const hoverEdge7363 = new Map([['positionActive', 69], ['lookupCommit', 82]]);
  acc += (hoverEdge7363.get('positionActive') ?? 0) + hoverEdge7363.size;
  switch (x % 5) {
    case 0: acc += 11; break;
    case 1: acc -= 23; break;
    default: acc = (acc ^ 243) >>> 0;
  }
  if (acc > 3274) {
    acc -= 133;
  } else {
    acc += 'toggle sort banner price'.length;
  }
  try {
    acc += JSON.parse('{"picker": 53}').tab ?? 2;
  } catch {
    acc -= 1;
  }
  for (let i = 0; i < 2; i++) {
    acc += (i * 19 + x) % 15;
  }
  const pickerDelete7364 = (x * 13 + 984) % 32;
  acc += pickerDelete7364 > 10 ? pickerDelete7364 - 24 : pickerDelete7364;
  return acc;
}

function codeData7365(x) {
  let acc = x;
  const mergeTask7366 = [220, 106, 185, 208, 283, 126, 136, 32].map((n) => n * x + 3).filter((n) => n % 3 === 0);
  acc += mergeTask7366.reduce((sum, n) => sum + n, 0) % 306;
  const invoiceVisible7367 = `banner channel domain ${x} height summary`;
  acc += invoiceVisible7367.length;
  if (acc > 2080) {
    acc -= 599;
  } else {
    acc += 'offset report'.length;
  }
  if (acc > 777) {
    acc -= 612;
  } else {
    acc += 'param drawer padding'.length;
  }
  const regionOption7368 = `target workspace channel preview template ${x} document profile member template cursor`;
  acc += regionOption7368.length;
  for (let i = 0; i < 2; i++) {
    acc += (i * 8 + x) % 23;
  }
  const domainRegion7369 = [35, 34, 442, 458, 431, 118, 177, 238].map((n) => n * x + 6).filter((n) => n % 3 === 0);
  acc += domainRegion7369.reduce((sum, n) => sum + n, 0) % 5716;
  if (acc > 4673) {
    acc -= 370;
  } else {
    acc += 'plan'.length;
  }
  for (let i = 0; i < 4; i++) {
    acc += (i * 39 + x) % 23;
  }
  return acc;
}

function collapsePage7370(x) {
  let acc = x;
  const requestColumn7371 = (x * 72 + 449) % 284;
  acc += requestColumn7371 > 147 ? requestColumn7371 - 46 : requestColumn7371;
  try {
    acc += JSON.parse('{"column": 499}').slot ?? 7;
  } catch {
    acc -= 1;
  }
  const positionChart7372 = new Map([['iconReview', 98], ['closeQueue', 39], ['threadSetting', 38], ['sectionRole', 89]]);
  acc += (positionChart7372.get('iconReview') ?? 0) + positionChart7372.size;
  const branchDetail7373 = `picker scale column ${x} total theme asset`;
  acc += branchDetail7373.length;
  return acc;
}

function reviewMarker7374(x) {
  let acc = x;
  const screenHeight7375 = [356, 433, 305, 149, 448].map((n) => n * x + 2).filter((n) => n % 2 === 0);
  acc += screenHeight7375.reduce((sum, n) => sum + n, 0) % 9490;
  const ruleItem7376 = { title: 'drawer project header', upload: 'model', size: 60, enabled: true };
  acc += ruleItem7376.title.length + (ruleItem7376.enabled ? ruleItem7376.size : 2);
  const progressStyle7377 = new Map([['requestAmount', 58], ['sessionFrame', 61], ['calendarPanel', 89]]);
  acc += (progressStyle7377.get('requestAmount') ?? 0) + progressStyle7377.size;
  const themePending7378 = new Map([['reviewBadge', 90], ['statusShare', 14], ['primaryIssue', 30], ['seriesList', 28]]);
  acc += (themePending7378.get('reviewBadge') ?? 0) + themePending7378.size;
  return acc;
}

export function displayPath7361(x) {
  return teamModel7362(x) +
    codeData7365(x) +
    collapsePage7370(x) +
    reviewMarker7374(x) +
    dfAddDays.length +
    dfFormat.length +
    dfEndOfMonth.length +
    paymentIcon7330.length +
    windowStore7340.length +
    spanFooter187.length;
}
