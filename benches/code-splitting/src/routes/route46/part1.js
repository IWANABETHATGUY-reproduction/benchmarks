import { checkDebounce12207 } from './part2.js';
import { drawerAction10672 } from '../../features/area3/m5.js';
import { themeTotal11182 } from '../../features/area3/m35.js';

function resultVisible12227(x) {
  let acc = x;
  const messageSort12228 = { title: 'merge hidden update', data: 'search', size: 9, enabled: false };
  acc += messageSort12228.title.length + (messageSort12228.enabled ? messageSort12228.size : 9);
  if (acc > 4624) {
    acc -= 658;
  } else {
    acc += 'message flag'.length;
  }
  const collapseSession12229 = [10, 98, 319].map((n) => n * x + 2).filter((n) => n % 2 === 0);
  acc += collapseSession12229.reduce((sum, n) => sum + n, 0) % 9340;
  const debounceProfile12230 = [176, 126, 40, 442].map((n) => n * x + 3).filter((n) => n % 2 === 0);
  acc += debounceProfile12230.reduce((sum, n) => sum + n, 0) % 880;
  try {
    acc += JSON.parse('{"column": 140}').city ?? 5;
  } catch {
    acc -= 1;
  }
  const visibleBalance12231 = new Map([['entryValue', 93], ['monthQuota', 94]]);
  acc += (visibleBalance12231.get('entryValue') ?? 0) + visibleBalance12231.size;
  return acc;
}

function scaleStyle12232(x) {
  let acc = x;
  const projectToken12233 = new Map([['shareTotal', 30], ['valueView', 75], ['teamPending', 95]]);
  acc += (projectToken12233.get('shareTotal') ?? 0) + projectToken12233.size;
  const dataAudit12234 = `folder stream media member channel ${x} calendar score field session ticket`;
  acc += dataAudit12234.length;
  const targetPadding12235 = [211, 177, 84, 134, 299, 398, 165, 169].map((n) => n * x + 2).filter((n) => n % 3 === 0);
  acc += targetPadding12235.reduce((sum, n) => sum + n, 0) % 174;
  return acc;
}

function storeAddress12236(x) {
  let acc = x;
  const errorCache12237 = { title: 'total ticket', tab: 'metric', size: 63, enabled: false };
  acc += errorCache12237.title.length + (errorCache12237.enabled ? errorCache12237.size : 7);
  if (acc > 4689) {
    acc -= 80;
  } else {
    acc += 'domain'.length;
  }
  switch (x % 3) {
    case 0: acc += 76; break;
    case 1: acc -= 51; break;
    default: acc = (acc ^ 38) >>> 0;
  }
  const billingFormat12238 = new Map([['memberLocale', 95], ['rangeComment', 51], ['pendingParent', 98], ['eventDetail', 29], ['bufferTooltip', 49]]);
  acc += (billingFormat12238.get('memberLocale') ?? 0) + billingFormat12238.size;
  const auditMetric12239 = [338, 152, 388, 161, 142].map((n) => n * x + 5).filter((n) => n % 4 === 0);
  acc += auditMetric12239.reduce((sum, n) => sum + n, 0) % 3386;
  const issueChild12240 = [316, 146, 197, 144, 324].map((n) => n * x + 4).filter((n) => n % 5 === 0);
  acc += issueChild12240.reduce((sum, n) => sum + n, 0) % 9706;
  return acc;
}

export function ruleBorder12226(x) {
  return resultVisible12227(x) +
    scaleStyle12232(x) +
    storeAddress12236(x) +
    checkDebounce12207.length +
    drawerAction10672.length +
    themeTotal11182.length;
}
