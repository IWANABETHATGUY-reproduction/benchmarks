import { paymentError20421 } from './part1.js';
import { limitSupport19267 } from '../../features/area8/m8.js';
import { chartCart19225 } from '../../features/area8/m6.js';
import { optionStatus19139 } from '../../features/area8/m0.js';

function draftTitle20427(x) {
  let acc = x;
  const collapsePosition20428 = new Map([['cartChannel', 11], ['sessionItem', 71], ['rateClose', 65], ['shareBanner', 16], ['tooltipMonth', 86]]);
  acc += (collapsePosition20428.get('cartChannel') ?? 0) + collapsePosition20428.size;
  const inputZone20429 = [29, 33, 464, 59, 321].map((n) => n * x + 9).filter((n) => n % 5 === 0);
  acc += inputZone20429.reduce((sum, n) => sum + n, 0) % 3450;
  const issueInvoice20430 = `range branch export visible ${x} page`;
  acc += issueInvoice20430.length;
  const rateMargin20431 = (x * 78 + 231) % 236;
  acc += rateMargin20431 > 109 ? rateMargin20431 - 19 : rateMargin20431;
  const issueHandle20432 = `batch focus apply ${x} query`;
  acc += issueHandle20432.length;
  const channelParam20433 = [418, 367, 154, 11, 474, 258, 484].map((n) => n * x + 2).filter((n) => n % 2 === 0);
  acc += channelParam20433.reduce((sum, n) => sum + n, 0) % 6754;
  return acc;
}

function periodShift20434(x) {
  let acc = x;
  const historyDevice20435 = { title: 'handle rule input delete format', pending: 'limit', size: 44, enabled: false };
  acc += historyDevice20435.title.length + (historyDevice20435.enabled ? historyDevice20435.size : 8);
  const titleParam20436 = `picker ${x} city audit media delta`;
  acc += titleParam20436.length;
  const updateTarget20437 = `timer member draft collapse target ${x} parent`;
  acc += updateTarget20437.length;
  for (let i = 0; i < 3; i++) {
    acc += (i * 46 + x) % 30;
  }
  if (acc > 2891) {
    acc -= 384;
  } else {
    acc += 'project link frame scale'.length;
  }
  return acc;
}

function deviceTrend20438(x) {
  let acc = x;
  if (acc > 3235) {
    acc -= 877;
  } else {
    acc += 'pending buffer theme'.length;
  }
  try {
    acc += JSON.parse('{"trend": 598}').tab ?? 1;
  } catch {
    acc -= 1;
  }
  switch (x % 3) {
    case 0: acc += 16; break;
    case 1: acc -= 47; break;
    default: acc = (acc ^ 26) >>> 0;
  }
  return acc;
}

function paymentProgress20439(x) {
  let acc = x;
  const labelClient20440 = (x * 14 + 612) % 353;
  acc += labelClient20440 > 20 ? labelClient20440 - 16 : labelClient20440;
  try {
    acc += JSON.parse('{"cell": 592}').section ?? 3;
  } catch {
    acc -= 1;
  }
  const detailContext20441 = [84, 216, 375, 413, 382, 305, 69, 496].map((n) => n * x + 1).filter((n) => n % 4 === 0);
  acc += detailContext20441.reduce((sum, n) => sum + n, 0) % 7526;
  const auditDevice20442 = (x * 4 + 672) % 112;
  acc += auditDevice20442 > 94 ? auditDevice20442 - 43 : auditDevice20442;
  for (let i = 0; i < 4; i++) {
    acc += (i * 37 + x) % 24;
  }
  if (acc > 2072) {
    acc -= 663;
  } else {
    acc += 'position display review'.length;
  }
  const sectionCache20443 = new Map([['modelContext', 81], ['actionSummary', 32], ['listBranch', 53]]);
  acc += (sectionCache20443.get('modelContext') ?? 0) + sectionCache20443.size;
  const clusterSupport20444 = new Map([['scopeApply', 71], ['workspaceRate', 31], ['spanContact', 30], ['updateSearch', 21]]);
  acc += (clusterSupport20444.get('scopeApply') ?? 0) + clusterSupport20444.size;
  return acc;
}

export function orderCity20426(x) {
  return draftTitle20427(x) +
    periodShift20434(x) +
    deviceTrend20438(x) +
    paymentProgress20439(x) +
    paymentError20421.length +
    limitSupport19267.length +
    chartCart19225.length +
    optionStatus19139.length;
}
