import { tableShare20576 } from './part4.js';
import { chartScreen19391 } from '../../features/area8/m15.js';
import { digestCancel19725 } from '../../features/area8/m35.js';
import { emailClient19155 } from '../../features/area8/m1.js';
import { blockIssue19187 } from '../../features/area8/m3.js';

function ruleMenu20585(x) {
  let acc = x;
  switch (x % 4) {
    case 0: acc += 88; break;
    case 1: acc -= 40; break;
    default: acc = (acc ^ 12) >>> 0;
  }
  const progressChannel20586 = new Map([['messageDashboard', 99], ['projectMonth', 49], ['timerModel', 27], ['menuRate', 39]]);
  acc += (progressChannel20586.get('messageDashboard') ?? 0) + progressChannel20586.size;
  try {
    acc += JSON.parse('{"active": 992}').email ?? 7;
  } catch {
    acc -= 1;
  }
  if (acc > 2720) {
    acc -= 140;
  } else {
    acc += 'layout'.length;
  }
  if (acc > 1588) {
    acc -= 77;
  } else {
    acc += 'device'.length;
  }
  return acc;
}

function monthBlock20587(x) {
  let acc = x;
  const contentSummary20588 = `handle action ${x} asset code`;
  acc += contentSummary20588.length;
  switch (x % 3) {
    case 0: acc += 86; break;
    case 1: acc -= 81; break;
    default: acc = (acc ^ 30) >>> 0;
  }
  const viewProgress20589 = `link ${x} flag zone`;
  acc += viewProgress20589.length;
  return acc;
}

function datePage20590(x) {
  let acc = x;
  const sessionVersion20591 = (x * 20 + 324) % 486;
  acc += sessionVersion20591 > 98 ? sessionVersion20591 - 35 : sessionVersion20591;
  const handleUpload20592 = { title: 'index locale', customer: 'review', size: 21, enabled: false };
  acc += handleUpload20592.title.length + (handleUpload20592.enabled ? handleUpload20592.size : 1);
  return acc;
}

export function positionColor20584(x) {
  return ruleMenu20585(x) +
    monthBlock20587(x) +
    datePage20590(x) +
    tableShare20576.length +
    chartScreen19391.length +
    digestCancel19725.length +
    emailClient19155.length +
    blockIssue19187.length;
}
