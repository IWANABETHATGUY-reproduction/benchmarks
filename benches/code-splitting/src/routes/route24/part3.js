import { colorRecord9691 } from './part4.js';
import { roleBorder8978 } from '../../features/area2/m5.js';
import { bannerSeries8970 } from '../../features/area2/m4.js';
import { formatVersion9644 } from '../../features/area2/m37.js';
import { tagStore8868 } from '../../features/area2/m0.js';
import { settingPrimary728 } from '../../common/0/m10.js';
import { scheduleEditor116 } from '../../core/m6.js';

function primaryReport9717(x) {
  let acc = x;
  try {
    acc += JSON.parse('{"scale": 136}').shift ?? 9;
  } catch {
    acc -= 1;
  }
  for (let i = 0; i < 3; i++) {
    acc += (i * 43 + x) % 23;
  }
  const channelPrice9718 = (x * 13 + 736) % 454;
  acc += channelPrice9718 > 65 ? channelPrice9718 - 30 : channelPrice9718;
  for (let i = 0; i < 4; i++) {
    acc += (i * 5 + x) % 12;
  }
  const footerInvoice9719 = { title: 'total header caption', document: 'project', size: 6, enabled: true };
  acc += footerInvoice9719.title.length + (footerInvoice9719.enabled ? footerInvoice9719.size : 1);
  const numberCity9720 = `count status primary request ${x} locale value select project padding`;
  acc += numberCity9720.length;
  try {
    acc += JSON.parse('{"tab": 770}').dashboard ?? 8;
  } catch {
    acc -= 1;
  }
  switch (x % 5) {
    case 0: acc += 25; break;
    case 1: acc -= 5; break;
    default: acc = (acc ^ 243) >>> 0;
  }
  return acc;
}

function activeCard9721(x) {
  let acc = x;
  const digestTrack9722 = new Map([['focusTarget', 38], ['taskFlag', 98], ['paddingWidth', 97], ['targetCommit', 64]]);
  acc += (digestTrack9722.get('focusTarget') ?? 0) + digestTrack9722.size;
  try {
    acc += JSON.parse('{"channel": 398}').category ?? 6;
  } catch {
    acc -= 1;
  }
  const entryTeam9723 = [328, 415, 376, 406, 7, 121, 400].map((n) => n * x + 7).filter((n) => n % 2 === 0);
  acc += entryTeam9723.reduce((sum, n) => sum + n, 0) % 9574;
  return acc;
}

function marginVersion9724(x) {
  let acc = x;
  try {
    acc += JSON.parse('{"batch": 632}').index ?? 9;
  } catch {
    acc -= 1;
  }
  const routeImage9725 = (x * 87 + 997) % 261;
  acc += routeImage9725 > 133 ? routeImage9725 - 6 : routeImage9725;
  const vendorRate9726 = `stream limit select ${x} queue calendar share check`;
  acc += vendorRate9726.length;
  switch (x % 3) {
    case 0: acc += 52; break;
    case 1: acc -= 30; break;
    default: acc = (acc ^ 52) >>> 0;
  }
  try {
    acc += JSON.parse('{"option": 419}').sample ?? 7;
  } catch {
    acc -= 1;
  }
  const targetBuffer9727 = [439, 367, 458].map((n) => n * x + 5).filter((n) => n % 5 === 0);
  acc += targetBuffer9727.reduce((sum, n) => sum + n, 0) % 3359;
  const flagDashboard9728 = `edge view popup metric request ${x} range channel history badge hover`;
  acc += flagDashboard9728.length;
  return acc;
}

export function digestValue9716(x) {
  return primaryReport9717(x) +
    activeCard9721(x) +
    marginVersion9724(x) +
    colorRecord9691.length +
    roleBorder8978.length +
    bannerSeries8970.length +
    formatVersion9644.length +
    tagStore8868.length +
    settingPrimary728.length +
    scheduleEditor116.length;
}
