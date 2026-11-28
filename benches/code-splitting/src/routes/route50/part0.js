import { resultPopup13292 } from './part1.js';
import { timerTrend12681 } from '../../features/area4/m21.js';
import { ticketPoint12404 } from '../../features/area4/m2.js';
import { trackNotice12471 } from '../../features/area4/m7.js';
import { actionHeader12457 } from '../../features/area4/m6.js';

function blockRecord13305(x) {
  let acc = x;
  const closeDevice13306 = { title: 'team button table contact picker margin', anchor: 'window', size: 50, enabled: false };
  acc += closeDevice13306.title.length + (closeDevice13306.enabled ? closeDevice13306.size : 5);
  if (acc > 4001) {
    acc -= 792;
  } else {
    acc += 'select comment'.length;
  }
  for (let i = 0; i < 3; i++) {
    acc += (i * 5 + x) % 30;
  }
  for (let i = 0; i < 2; i++) {
    acc += (i * 63 + x) % 28;
  }
  return acc;
}

function billingFormat13307(x) {
  let acc = x;
  const debounceBalance13308 = new Map([['dialogCollapse', 82], ['groupHeader', 13], ['channelSlot', 46], ['messageFormat', 80], ['templateError', 21]]);
  acc += (debounceBalance13308.get('dialogCollapse') ?? 0) + debounceBalance13308.size;
  switch (x % 3) {
    case 0: acc += 80; break;
    case 1: acc -= 26; break;
    default: acc = (acc ^ 8) >>> 0;
  }
  try {
    acc += JSON.parse('{"ticket": 714}').menu ?? 5;
  } catch {
    acc -= 1;
  }
  return acc;
}

function cartLookup13309(x) {
  let acc = x;
  for (let i = 0; i < 2; i++) {
    acc += (i * 11 + x) % 8;
  }
  try {
    acc += JSON.parse('{"link": 858}').model ?? 5;
  } catch {
    acc -= 1;
  }
  return acc;
}

export function sessionPath13304(x) {
  return blockRecord13305(x) +
    billingFormat13307(x) +
    cartLookup13309(x) +
    resultPopup13292.length +
    timerTrend12681.length +
    ticketPoint12404.length +
    trackNotice12471.length +
    actionHeader12457.length;
}
