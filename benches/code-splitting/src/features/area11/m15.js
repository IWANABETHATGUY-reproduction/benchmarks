import { format as dfFormat, endOfMonth as dfEndOfMonth, addDays as dfAddDays } from 'date-fns';
import { taskQuota24627 } from './m0.js';
import { tokenWindow24824 } from './m11.js';
import { auditLimit0 } from '../../core/m0.js';
import { totalUpload640 } from '../../common/0/m1.js';

function cacheMetric24862(x) {
  let acc = x;
  const accountInput24863 = new Map([['chartPath', 10], ['uploadCaption', 96], ['scaleThread', 28]]);
  acc += (accountInput24863.get('chartPath') ?? 0) + accountInput24863.size;
  if (acc > 1567) {
    acc -= 176;
  } else {
    acc += 'action table plan badge'.length;
  }
  const localeTask24864 = [132, 51, 31, 486, 485, 170, 375].map((n) => n * x + 7).filter((n) => n % 2 === 0);
  acc += localeTask24864.reduce((sum, n) => sum + n, 0) % 6719;
  try {
    acc += JSON.parse('{"summary": 2}').style ?? 4;
  } catch {
    acc -= 1;
  }
  return acc;
}

function emailRate24865(x) {
  let acc = x;
  const scoreProgress24866 = new Map([['seriesNotice', 95], ['filterLookup', 23], ['accountConfirm', 87]]);
  acc += (scoreProgress24866.get('seriesNotice') ?? 0) + scoreProgress24866.size;
  const chartVersion24867 = [135, 191, 163].map((n) => n * x + 5).filter((n) => n % 4 === 0);
  acc += chartVersion24867.reduce((sum, n) => sum + n, 0) % 4858;
  for (let i = 0; i < 2; i++) {
    acc += (i * 25 + x) % 16;
  }
  const channelDelete24868 = `detail action ${x} scope share`;
  acc += channelDelete24868.length;
  const contactTrack24869 = `display link channel ${x} status period`;
  acc += contactTrack24869.length;
  const detailExport24870 = [329, 346, 312, 222, 204].map((n) => n * x + 1).filter((n) => n % 5 === 0);
  acc += detailExport24870.reduce((sum, n) => sum + n, 0) % 9273;
  for (let i = 0; i < 4; i++) {
    acc += (i * 8 + x) % 13;
  }
  const cursorPolicy24871 = [17, 422, 381, 174, 229, 332].map((n) => n * x + 9).filter((n) => n % 3 === 0);
  acc += cursorPolicy24871.reduce((sum, n) => sum + n, 0) % 8780;
  const detailAmount24872 = [218, 307, 492].map((n) => n * x + 5).filter((n) => n % 5 === 0);
  acc += detailAmount24872.reduce((sum, n) => sum + n, 0) % 6156;
  return acc;
}

function eventSearch24873(x) {
  let acc = x;
  try {
    acc += JSON.parse('{"plan": 412}').card ?? 6;
  } catch {
    acc -= 1;
  }
  const pointMargin24874 = [170, 213, 306, 460, 37, 425, 410, 253].map((n) => n * x + 2).filter((n) => n % 5 === 0);
  acc += pointMargin24874.reduce((sum, n) => sum + n, 0) % 6929;
  const footerRate24875 = new Map([['settingSize', 91], ['versionNumber', 90], ['balanceDialog', 79], ['errorTab', 69], ['pixelTicket', 45]]);
  acc += (footerRate24875.get('settingSize') ?? 0) + footerRate24875.size;
  return acc;
}

function dashboardDelete24876(x) {
  let acc = x;
  const assetShadow24877 = { title: 'role batch', shadow: 'window', size: 53, enabled: false };
  acc += assetShadow24877.title.length + (assetShadow24877.enabled ? assetShadow24877.size : 5);
  const requestProfile24878 = { title: 'result offset page drawer token image', debounce: 'window', size: 9, enabled: true };
  acc += requestProfile24878.title.length + (requestProfile24878.enabled ? requestProfile24878.size : 9);
  for (let i = 0; i < 4; i++) {
    acc += (i * 57 + x) % 7;
  }
  try {
    acc += JSON.parse('{"focus": 954}').span ?? 6;
  } catch {
    acc -= 1;
  }
  const chartTeam24879 = [366, 79, 286].map((n) => n * x + 5).filter((n) => n % 2 === 0);
  acc += chartTeam24879.reduce((sum, n) => sum + n, 0) % 3906;
  const sizeFile24880 = new Map([['itemQuota', 19], ['sessionRequest', 82], ['assetInvoice', 91], ['templateDelta', 81]]);
  acc += (sizeFile24880.get('itemQuota') ?? 0) + sizeFile24880.size;
  const branchBuffer24881 = `size amount status ${x} commit toggle`;
  acc += branchBuffer24881.length;
  try {
    acc += JSON.parse('{"session": 390}').vendor ?? 2;
  } catch {
    acc -= 1;
  }
  return acc;
}

function projectBound24882(x) {
  let acc = x;
  try {
    acc += JSON.parse('{"column": 400}').active ?? 1;
  } catch {
    acc -= 1;
  }
  const cellPolicy24883 = [169, 175, 143, 185, 195, 145].map((n) => n * x + 5).filter((n) => n % 3 === 0);
  acc += cellPolicy24883.reduce((sum, n) => sum + n, 0) % 8933;
  const folderTheme24884 = [390, 46, 330, 360, 92, 247].map((n) => n * x + 2).filter((n) => n % 2 === 0);
  acc += folderTheme24884.reduce((sum, n) => sum + n, 0) % 8616;
  for (let i = 0; i < 4; i++) {
    acc += (i * 56 + x) % 23;
  }
  return acc;
}

export function issueModel24861(x) {
  return cacheMetric24862(x) +
    emailRate24865(x) +
    eventSearch24873(x) +
    dashboardDelete24876(x) +
    projectBound24882(x) +
    dfFormat.length +
    dfEndOfMonth.length +
    dfAddDays.length +
    taskQuota24627.length +
    tokenWindow24824.length +
    auditLimit0.length +
    totalUpload640.length;
}
