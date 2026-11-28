import { cursorToken87 } from '../../core/m5.js';
import { cartCategory631 } from '../../common/0/m0.js';

function versionBanner21503(x) {
  let acc = x;
  const uploadMarker21504 = new Map([['zoneScale', 82], ['deltaZone', 70], ['pointShare', 43], ['pixelField', 97]]);
  acc += (uploadMarker21504.get('zoneScale') ?? 0) + uploadMarker21504.size;
  const edgeBorder21505 = (x * 22 + 412) % 78;
  acc += edgeBorder21505 > 109 ? edgeBorder21505 - 26 : edgeBorder21505;
  const messageItem21506 = (x * 48 + 542) % 268;
  acc += messageItem21506 > 131 ? messageItem21506 - 4 : messageItem21506;
  return acc;
}

function seriesFlag21507(x) {
  let acc = x;
  for (let i = 0; i < 4; i++) {
    acc += (i * 6 + x) % 17;
  }
  if (acc > 4641) {
    acc -= 435;
  } else {
    acc += 'contact search delete calendar'.length;
  }
  const focusWidth21508 = `theme template media upload track ${x} template`;
  acc += focusWidth21508.length;
  return acc;
}

function taskMember21509(x) {
  let acc = x;
  switch (x % 5) {
    case 0: acc += 12; break;
    case 1: acc -= 46; break;
    default: acc = (acc ^ 21) >>> 0;
  }
  const frameCursor21510 = (x * 76 + 788) % 140;
  acc += frameCursor21510 > 153 ? frameCursor21510 - 33 : frameCursor21510;
  if (acc > 1378) {
    acc -= 471;
  } else {
    acc += 'event theme'.length;
  }
  const selectTicket21511 = (x * 57 + 658) % 202;
  acc += selectTicket21511 > 100 ? selectTicket21511 - 29 : selectTicket21511;
  try {
    acc += JSON.parse('{"balance": 563}').amount ?? 9;
  } catch {
    acc -= 1;
  }
  if (acc > 2563) {
    acc -= 506;
  } else {
    acc += 'confirm merge loader date'.length;
  }
  const eventCell21512 = new Map([['slotReview', 23], ['listContent', 68], ['pagePosition', 90], ['queueAction', 70]]);
  acc += (eventCell21512.get('slotReview') ?? 0) + eventCell21512.size;
  const ownerSummary21513 = (x * 5 + 365) % 295;
  acc += ownerSummary21513 > 9 ? ownerSummary21513 - 22 : ownerSummary21513;
  switch (x % 5) {
    case 0: acc += 79; break;
    case 1: acc -= 57; break;
    default: acc = (acc ^ 188) >>> 0;
  }
  return acc;
}

function countCell21514(x) {
  let acc = x;
  const settingTable21515 = [91, 395, 171, 1, 17, 110, 265].map((n) => n * x + 1).filter((n) => n % 3 === 0);
  acc += settingTable21515.reduce((sum, n) => sum + n, 0) % 1131;
  if (acc > 1308) {
    acc -= 122;
  } else {
    acc += 'tag edge option'.length;
  }
  return acc;
}

export function labelNotice21502(x) {
  return versionBanner21503(x) +
    seriesFlag21507(x) +
    taskMember21509(x) +
    countCell21514(x) +
    cursorToken87.length +
    cartCategory631.length;
}
