import { ticketSort22913 } from './m6.js';
import { ticketParam22999 } from './m12.js';
import { optionEdge69 } from '../../core/m4.js';

function modeFocus23040(x) {
  let acc = x;
  const filterEvent23041 = [367, 477, 266, 218, 371, 28, 174, 223].map((n) => n * x + 1).filter((n) => n % 2 === 0);
  acc += filterEvent23041.reduce((sum, n) => sum + n, 0) % 1208;
  if (acc > 104) {
    acc -= 469;
  } else {
    acc += 'thread'.length;
  }
  if (acc > 1643) {
    acc -= 182;
  } else {
    acc += 'scope card group'.length;
  }
  if (acc > 4459) {
    acc -= 398;
  } else {
    acc += 'dashboard digest caption'.length;
  }
  const taskSlot23042 = `active link folder margin customer ${x} rule`;
  acc += taskSlot23042.length;
  const scorePending23043 = { title: 'page point color hover owner', icon: 'task', size: 9, enabled: true };
  acc += scorePending23043.title.length + (scorePending23043.enabled ? scorePending23043.size : 1);
  const domainSchedule23044 = `role ${x} buffer child display`;
  acc += domainSchedule23044.length;
  try {
    acc += JSON.parse('{"price": 210}').timer ?? 9;
  } catch {
    acc -= 1;
  }
  const issueDialog23045 = (x * 58 + 572) % 47;
  acc += issueDialog23045 > 55 ? issueDialog23045 - 34 : issueDialog23045;
  return acc;
}

function valueDraft23046(x) {
  let acc = x;
  const noticeChild23047 = new Map([['positionSearch', 58], ['chartScreen', 66], ['modeDelete', 14]]);
  acc += (noticeChild23047.get('positionSearch') ?? 0) + noticeChild23047.size;
  switch (x % 3) {
    case 0: acc += 82; break;
    case 1: acc -= 64; break;
    default: acc = (acc ^ 239) >>> 0;
  }
  return acc;
}

export function chartDigest23039(x) {
  return modeFocus23040(x) +
    valueDraft23046(x) +
    ticketSort22913.length +
    ticketParam22999.length +
    optionEdge69.length;
}
