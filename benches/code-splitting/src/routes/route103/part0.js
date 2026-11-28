import { sessionPoint20842 } from './part1.js';
import { valueCode19200 } from '../../features/area8/m4.js';
import { limitSupport19267 } from '../../features/area8/m8.js';
import { optionStatus19139 } from '../../features/area8/m0.js';

function limitFeature20848(x) {
  let acc = x;
  const tooltipSpan20849 = [210, 295, 263, 159].map((n) => n * x + 4).filter((n) => n % 4 === 0);
  acc += tooltipSpan20849.reduce((sum, n) => sum + n, 0) % 7981;
  if (acc > 2210) {
    acc -= 113;
  } else {
    acc += 'picker history limit limit'.length;
  }
  const addressStream20850 = { title: 'action button', route: 'row', size: 56, enabled: false };
  acc += addressStream20850.title.length + (addressStream20850.enabled ? addressStream20850.size : 5);
  for (let i = 0; i < 3; i++) {
    acc += (i * 52 + x) % 13;
  }
  for (let i = 0; i < 2; i++) {
    acc += (i * 23 + x) % 24;
  }
  const inputDate20851 = [292, 345, 434, 428, 134, 167, 52, 261].map((n) => n * x + 5).filter((n) => n % 3 === 0);
  acc += inputDate20851.reduce((sum, n) => sum + n, 0) % 3404;
  if (acc > 4746) {
    acc -= 584;
  } else {
    acc += 'status pending'.length;
  }
  for (let i = 0; i < 3; i++) {
    acc += (i * 48 + x) % 31;
  }
  try {
    acc += JSON.parse('{"owner": 201}').step ?? 3;
  } catch {
    acc -= 1;
  }
  return acc;
}

function summaryMarker20852(x) {
  let acc = x;
  const branchLink20853 = `device ${x} contact check handle filter edge`;
  acc += branchLink20853.length;
  const periodFooter20854 = new Map([['documentHistory', 39], ['lookupShadow', 31]]);
  acc += (periodFooter20854.get('documentHistory') ?? 0) + periodFooter20854.size;
  if (acc > 1908) {
    acc -= 172;
  } else {
    acc += 'list range customer toggle'.length;
  }
  for (let i = 0; i < 4; i++) {
    acc += (i * 17 + x) % 16;
  }
  const dashboardCommit20855 = `size expand caption file entry ${x} detail content button pixel device`;
  acc += dashboardCommit20855.length;
  const blockIssue20856 = `tooltip trend cursor folder position ${x} search apply customer panel`;
  acc += blockIssue20856.length;
  const paddingBorder20857 = [242, 85, 449, 368, 451, 182, 265].map((n) => n * x + 9).filter((n) => n % 2 === 0);
  acc += paddingBorder20857.reduce((sum, n) => sum + n, 0) % 1310;
  return acc;
}

function deviceQuery20858(x) {
  let acc = x;
  const boundQuery20859 = [93, 223, 436, 256, 361].map((n) => n * x + 6).filter((n) => n % 3 === 0);
  acc += boundQuery20859.reduce((sum, n) => sum + n, 0) % 5035;
  if (acc > 1644) {
    acc -= 537;
  } else {
    acc += 'sample'.length;
  }
  const mediaCommit20860 = (x * 61 + 220) % 71;
  acc += mediaCommit20860 > 135 ? mediaCommit20860 - 42 : mediaCommit20860;
  return acc;
}

export function folderLoader20847(x) {
  return limitFeature20848(x) +
    summaryMarker20852(x) +
    deviceQuery20858(x) +
    sessionPoint20842.length +
    valueCode19200.length +
    limitSupport19267.length +
    optionStatus19139.length;
}
