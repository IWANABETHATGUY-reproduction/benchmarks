import { pickerCursor25385 } from './part1.js';
import { noticeScope24651 } from '../../features/area11/m3.js';
import { taskQuota24627 } from '../../features/area11/m0.js';
import { hoverClient658 } from '../../common/0/m4.js';

function resultComment25438(x) {
  let acc = x;
  const deviceError25439 = new Map([['quotaTrend', 27], ['updateWidth', 87], ['formatRecord', 9]]);
  acc += (deviceError25439.get('quotaTrend') ?? 0) + deviceError25439.size;
  try {
    acc += JSON.parse('{"event": 817}').group ?? 1;
  } catch {
    acc -= 1;
  }
  const widthBranch25440 = (x * 32 + 740) % 90;
  acc += widthBranch25440 > 44 ? widthBranch25440 - 39 : widthBranch25440;
  return acc;
}

function iconLabel25441(x) {
  let acc = x;
  const listQueue25442 = `span folder owner team ${x} hidden`;
  acc += listQueue25442.length;
  const shadowAction25443 = `media style close list ${x} height`;
  acc += shadowAction25443.length;
  for (let i = 0; i < 4; i++) {
    acc += (i * 20 + x) % 9;
  }
  if (acc > 1407) {
    acc -= 521;
  } else {
    acc += 'column owner document'.length;
  }
  try {
    acc += JSON.parse('{"sheet": 173}').region ?? 8;
  } catch {
    acc -= 1;
  }
  const expandAmount25444 = `merge locale path index domain ${x} stream theme number option`;
  acc += expandAmount25444.length;
  const displayParam25445 = (x * 82 + 305) % 26;
  acc += displayParam25445 > 46 ? displayParam25445 - 26 : displayParam25445;
  return acc;
}

export function marginOrder25437(x) {
  return resultComment25438(x) +
    iconLabel25441(x) +
    pickerCursor25385.length +
    noticeScope24651.length +
    taskQuota24627.length +
    hoverClient658.length;
}
