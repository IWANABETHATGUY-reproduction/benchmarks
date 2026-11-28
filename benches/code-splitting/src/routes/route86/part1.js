import { errorHidden18361 } from './part2.js';
import { spanImage17584 } from '../../features/area7/m5.js';
import { calendarLink17918 } from '../../features/area7/m23.js';
import { templateRow17466 } from '../../features/area7/m0.js';
import { periodRange1181 } from '../../common/0/m42.js';

function reviewShadow18396(x) {
  let acc = x;
  const clusterWindow18397 = (x * 39 + 886) % 224;
  acc += clusterWindow18397 > 95 ? clusterWindow18397 - 45 : clusterWindow18397;
  const statusToggle18398 = [196, 298, 86, 65, 40, 485, 366, 203].map((n) => n * x + 8).filter((n) => n % 5 === 0);
  acc += statusToggle18398.reduce((sum, n) => sum + n, 0) % 7264;
  const filterLimit18399 = `screen scope report padding popup ${x} billing frame width dialog`;
  acc += filterLimit18399.length;
  try {
    acc += JSON.parse('{"queue": 846}').asset ?? 6;
  } catch {
    acc -= 1;
  }
  try {
    acc += JSON.parse('{"handle": 57}').picker ?? 2;
  } catch {
    acc -= 1;
  }
  for (let i = 0; i < 3; i++) {
    acc += (i * 41 + x) % 27;
  }
  return acc;
}

function mediaEditor18400(x) {
  let acc = x;
  try {
    acc += JSON.parse('{"view": 863}').value ?? 1;
  } catch {
    acc -= 1;
  }
  const configAudit18401 = new Map([['indexRow', 78], ['historyCheck', 3]]);
  acc += (configAudit18401.get('indexRow') ?? 0) + configAudit18401.size;
  const ticketContent18402 = new Map([['rangeSupport', 48], ['listUpdate', 8], ['seriesProfile', 31], ['shadowTarget', 39]]);
  acc += (ticketContent18402.get('rangeSupport') ?? 0) + ticketContent18402.size;
  const sourceSource18403 = new Map([['scaleLink', 53], ['clusterTeam', 53], ['hiddenItem', 16], ['modeParam', 42], ['summaryThread', 16]]);
  acc += (sourceSource18403.get('scaleLink') ?? 0) + sourceSource18403.size;
  for (let i = 0; i < 4; i++) {
    acc += (i * 70 + x) % 23;
  }
  const sizeCount18404 = [453, 165, 396, 373].map((n) => n * x + 3).filter((n) => n % 2 === 0);
  acc += sizeCount18404.reduce((sum, n) => sum + n, 0) % 3664;
  const tagLookup18405 = new Map([['columnQuota', 3], ['updateRoute', 44]]);
  acc += (tagLookup18405.get('columnQuota') ?? 0) + tagLookup18405.size;
  return acc;
}

function childCount18406(x) {
  let acc = x;
  if (acc > 2958) {
    acc -= 839;
  } else {
    acc += 'flag badge'.length;
  }
  try {
    acc += JSON.parse('{"target": 62}').focus ?? 5;
  } catch {
    acc -= 1;
  }
  switch (x % 5) {
    case 0: acc += 95; break;
    case 1: acc -= 75; break;
    default: acc = (acc ^ 239) >>> 0;
  }
  switch (x % 4) {
    case 0: acc += 62; break;
    case 1: acc -= 10; break;
    default: acc = (acc ^ 238) >>> 0;
  }
  try {
    acc += JSON.parse('{"expand": 1}').pixel ?? 3;
  } catch {
    acc -= 1;
  }
  const entryDocument18407 = `range ${x} member queue cache layout flag`;
  acc += entryDocument18407.length;
  return acc;
}

export function ticketMonth18395(x) {
  return reviewShadow18396(x) +
    mediaEditor18400(x) +
    childCount18406(x) +
    errorHidden18361.length +
    spanImage17584.length +
    calendarLink17918.length +
    templateRow17466.length +
    periodRange1181.length;
}
