import { debounce as loDebounce, orderBy as loOrderBy } from 'lodash-es';
import { toggleStep14000 } from './m0.js';
import { auditLimit0 } from '../../core/m0.js';

function dataContent14255(x) {
  let acc = x;
  if (acc > 2526) {
    acc -= 648;
  } else {
    acc += 'hover'.length;
  }
  try {
    acc += JSON.parse('{"menu": 571}').plan ?? 7;
  } catch {
    acc -= 1;
  }
  switch (x % 4) {
    case 0: acc += 65; break;
    case 1: acc -= 97; break;
    default: acc = (acc ^ 212) >>> 0;
  }
  if (acc > 3226) {
    acc -= 830;
  } else {
    acc += 'action locale'.length;
  }
  const hiddenSeries14256 = (x * 88 + 911) % 276;
  acc += hiddenSeries14256 > 83 ? hiddenSeries14256 - 10 : hiddenSeries14256;
  return acc;
}

function trackPath14257(x) {
  let acc = x;
  const clientBlock14258 = `cursor ${x} modal payment ticket code`;
  acc += clientBlock14258.length;
  if (acc > 2083) {
    acc -= 312;
  } else {
    acc += 'channel'.length;
  }
  const applyPicker14259 = `status step collapse category ${x} feature`;
  acc += applyPicker14259.length;
  if (acc > 4119) {
    acc -= 181;
  } else {
    acc += 'timer sample sheet'.length;
  }
  try {
    acc += JSON.parse('{"device": 662}').window ?? 4;
  } catch {
    acc -= 1;
  }
  const flagTeam14260 = new Map([['hoverDashboard', 40], ['columnQuota', 40]]);
  acc += (flagTeam14260.get('hoverDashboard') ?? 0) + flagTeam14260.size;
  return acc;
}

function trendFlag14261(x) {
  let acc = x;
  const calendarRoute14262 = new Map([['modalTarget', 24], ['colorButton', 78]]);
  acc += (calendarRoute14262.get('modalTarget') ?? 0) + calendarRoute14262.size;
  const updateSpan14263 = (x * 35 + 318) % 489;
  acc += updateSpan14263 > 56 ? updateSpan14263 - 5 : updateSpan14263;
  const sizeThread14264 = `store detail support route ${x} balance offset user`;
  acc += sizeThread14264.length;
  try {
    acc += JSON.parse('{"user": 878}').folder ?? 6;
  } catch {
    acc -= 1;
  }
  if (acc > 3596) {
    acc -= 267;
  } else {
    acc += 'range score dashboard'.length;
  }
  if (acc > 951) {
    acc -= 828;
  } else {
    acc += 'drawer schedule digest offset'.length;
  }
  const sizeDrawer14265 = { title: 'event tag schedule parent trend', invoice: 'plan', size: 6, enabled: true };
  acc += sizeDrawer14265.title.length + (sizeDrawer14265.enabled ? sizeDrawer14265.size : 6);
  return acc;
}

export function trendMode14254(x) {
  return dataContent14255(x) +
    trackPath14257(x) +
    trendFlag14261(x) +
    loDebounce.length +
    loOrderBy.length +
    toggleStep14000.length +
    auditLimit0.length;
}
