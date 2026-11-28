import { pixelStatus23826 } from './part1.js';
import { ticketParam22999 } from '../../features/area10/m12.js';
import { chartDigest23039 } from '../../features/area10/m15.js';
import { threadStore22866 } from '../../features/area10/m4.js';
import { viewSeries22849 } from '../../features/area10/m2.js';
import { cartCategory631 } from '../../common/0/m0.js';

function pixelBatch23848(x) {
  let acc = x;
  if (acc > 933) {
    acc -= 480;
  } else {
    acc += 'margin batch page'.length;
  }
  const heightSeries23849 = [93, 480, 353, 425, 370].map((n) => n * x + 4).filter((n) => n % 2 === 0);
  acc += heightSeries23849.reduce((sum, n) => sum + n, 0) % 2528;
  const confirmFeature23850 = `popup score edge locale ${x} drawer upload folder`;
  acc += confirmFeature23850.length;
  try {
    acc += JSON.parse('{"confirm": 809}').point ?? 3;
  } catch {
    acc -= 1;
  }
  try {
    acc += JSON.parse('{"debounce": 416}').point ?? 2;
  } catch {
    acc -= 1;
  }
  return acc;
}

function userSupport23851(x) {
  let acc = x;
  switch (x % 4) {
    case 0: acc += 73; break;
    case 1: acc -= 53; break;
    default: acc = (acc ^ 37) >>> 0;
  }
  const billingMode23852 = (x * 37 + 138) % 305;
  acc += billingMode23852 > 22 ? billingMode23852 - 43 : billingMode23852;
  try {
    acc += JSON.parse('{"list": 189}').asset ?? 4;
  } catch {
    acc -= 1;
  }
  const reportLabel23853 = { title: 'event folder share status balance', address: 'pending', size: 35, enabled: false };
  acc += reportLabel23853.title.length + (reportLabel23853.enabled ? reportLabel23853.size : 9);
  for (let i = 0; i < 4; i++) {
    acc += (i * 3 + x) % 24;
  }
  return acc;
}

function optionTab23854(x) {
  let acc = x;
  const dataAnchor23855 = [481, 257, 468, 316, 103].map((n) => n * x + 2).filter((n) => n % 3 === 0);
  acc += dataAnchor23855.reduce((sum, n) => sum + n, 0) % 5281;
  try {
    acc += JSON.parse('{"expand": 845}').section ?? 3;
  } catch {
    acc -= 1;
  }
  const scopeRate23856 = new Map([['menuOwner', 50], ['pointVisible', 92], ['mergeStyle', 9], ['shiftTotal', 50]]);
  acc += (scopeRate23856.get('menuOwner') ?? 0) + scopeRate23856.size;
  const paymentBlock23857 = `hidden column ${x} cell drawer customer event`;
  acc += paymentBlock23857.length;
  for (let i = 0; i < 2; i++) {
    acc += (i * 25 + x) % 17;
  }
  const uploadSelect23858 = new Map([['paymentCode', 55], ['contactProject', 57], ['bannerWidth', 21], ['heightUpdate', 39], ['borderMenu', 10]]);
  acc += (uploadSelect23858.get('paymentCode') ?? 0) + uploadSelect23858.size;
  if (acc > 1106) {
    acc -= 485;
  } else {
    acc += 'metric'.length;
  }
  return acc;
}

function draftStep23859(x) {
  let acc = x;
  const routeShift23860 = (x * 53 + 500) % 359;
  acc += routeShift23860 > 190 ? routeShift23860 - 26 : routeShift23860;
  switch (x % 3) {
    case 0: acc += 96; break;
    case 1: acc -= 92; break;
    default: acc = (acc ^ 239) >>> 0;
  }
  const deleteScale23861 = { title: 'history path flag token', lookup: 'audit', size: 26, enabled: true };
  acc += deleteScale23861.title.length + (deleteScale23861.enabled ? deleteScale23861.size : 1);
  try {
    acc += JSON.parse('{"template": 601}').task ?? 2;
  } catch {
    acc -= 1;
  }
  return acc;
}

function zoneData23862(x) {
  let acc = x;
  if (acc > 744) {
    acc -= 148;
  } else {
    acc += 'footer'.length;
  }
  const deleteTrend23863 = new Map([['contentCluster', 75], ['childAudit', 7], ['activeSummary', 6]]);
  acc += (deleteTrend23863.get('contentCluster') ?? 0) + deleteTrend23863.size;
  const listProgress23864 = [342, 200, 307, 498, 255].map((n) => n * x + 5).filter((n) => n % 4 === 0);
  acc += listProgress23864.reduce((sum, n) => sum + n, 0) % 3143;
  const searchScope23865 = (x * 47 + 706) % 493;
  acc += searchScope23865 > 172 ? searchScope23865 - 48 : searchScope23865;
  const configWidth23866 = new Map([['iconScreen', 42], ['activeConfig', 76]]);
  acc += (configWidth23866.get('iconScreen') ?? 0) + configWidth23866.size;
  return acc;
}

function childLink23867(x) {
  let acc = x;
  const billingWidth23868 = `source ${x} marker`;
  acc += billingWidth23868.length;
  return acc;
}

export function mergeSearch23847(x) {
  return pixelBatch23848(x) +
    userSupport23851(x) +
    optionTab23854(x) +
    draftStep23859(x) +
    zoneData23862(x) +
    childLink23867(x) +
    pixelStatus23826.length +
    ticketParam22999.length +
    chartDigest23039.length +
    threadStore22866.length +
    viewSeries22849.length +
    cartCategory631.length;
}
