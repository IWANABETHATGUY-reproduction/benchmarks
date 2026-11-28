import { differenceInCalendarDays as dfDifferenceInCalendarDays, endOfMonth as dfEndOfMonth } from 'date-fns';
import { orderFooter24690 } from './m6.js';
import { cursorToken87 } from '../../core/m5.js';

function queryQuery25199(x) {
  let acc = x;
  try {
    acc += JSON.parse('{"style": 903}').route ?? 7;
  } catch {
    acc -= 1;
  }
  try {
    acc += JSON.parse('{"anchor": 198}').menu ?? 9;
  } catch {
    acc -= 1;
  }
  try {
    acc += JSON.parse('{"select": 165}').rate ?? 1;
  } catch {
    acc -= 1;
  }
  const slotSample25200 = { title: 'picker button count handle', sheet: 'comment', size: 37, enabled: true };
  acc += slotSample25200.title.length + (slotSample25200.enabled ? slotSample25200.size : 9);
  switch (x % 4) {
    case 0: acc += 82; break;
    case 1: acc -= 41; break;
    default: acc = (acc ^ 177) >>> 0;
  }
  const borderRecord25201 = new Map([['toggleTrack', 62], ['exportCount', 14], ['documentLayout', 46], ['zoneMargin', 17], ['sheetApply', 27]]);
  acc += (borderRecord25201.get('toggleTrack') ?? 0) + borderRecord25201.size;
  const footerResult25202 = `track ${x} pending`;
  acc += footerResult25202.length;
  const imageTrack25203 = `template setting comment ${x} store code header`;
  acc += imageTrack25203.length;
  for (let i = 0; i < 2; i++) {
    acc += (i * 25 + x) % 16;
  }
  return acc;
}

function supportCart25204(x) {
  let acc = x;
  if (acc > 1600) {
    acc -= 705;
  } else {
    acc += 'index'.length;
  }
  const statusUpload25205 = { title: 'layout panel thread channel', action: 'icon', size: 32, enabled: true };
  acc += statusUpload25205.title.length + (statusUpload25205.enabled ? statusUpload25205.size : 5);
  return acc;
}

export function pixelNumber25198(x) {
  return queryQuery25199(x) +
    supportCart25204(x) +
    dfDifferenceInCalendarDays.length +
    dfEndOfMonth.length +
    orderFooter24690.length +
    cursorToken87.length;
}
