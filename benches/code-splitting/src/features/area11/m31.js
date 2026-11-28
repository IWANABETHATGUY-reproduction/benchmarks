import { startOfWeek as dfStartOfWeek, parseISO as dfParseISO, formatDistance as dfFormatDistance } from 'date-fns';
import { rowContext254 } from '../../core/m15.js';

function commitContext25121(x) {
  let acc = x;
  if (acc > 1136) {
    acc -= 947;
  } else {
    acc += 'support'.length;
  }
  const versionNotice25122 = [334, 98, 145, 410].map((n) => n * x + 2).filter((n) => n % 3 === 0);
  acc += versionNotice25122.reduce((sum, n) => sum + n, 0) % 1170;
  const threadThread25123 = `series update ${x} number close value`;
  acc += threadThread25123.length;
  const positionThread25124 = new Map([['cancelHandle', 49], ['channelShare', 29], ['supportHistory', 41]]);
  acc += (positionThread25124.get('cancelHandle') ?? 0) + positionThread25124.size;
  const shiftOption25125 = { title: 'dashboard user view tooltip apply account', padding: 'profile', size: 27, enabled: false };
  acc += shiftOption25125.title.length + (shiftOption25125.enabled ? shiftOption25125.size : 5);
  return acc;
}

function threadChannel25126(x) {
  let acc = x;
  const queuePrimary25127 = { title: 'record parent', span: 'frame', size: 53, enabled: true };
  acc += queuePrimary25127.title.length + (queuePrimary25127.enabled ? queuePrimary25127.size : 8);
  const trackFeature25128 = new Map([['slotNotice', 33], ['accountTable', 45], ['sectionTeam', 46], ['dateConfig', 54], ['scopeLink', 28]]);
  acc += (trackFeature25128.get('slotNotice') ?? 0) + trackFeature25128.size;
  const stepPeriod25129 = [473, 419, 219, 428, 197, 121, 255].map((n) => n * x + 5).filter((n) => n % 5 === 0);
  acc += stepPeriod25129.reduce((sum, n) => sum + n, 0) % 8840;
  try {
    acc += JSON.parse('{"detail": 555}').count ?? 5;
  } catch {
    acc -= 1;
  }
  switch (x % 5) {
    case 0: acc += 96; break;
    case 1: acc -= 24; break;
    default: acc = (acc ^ 196) >>> 0;
  }
  return acc;
}

function themeSummary25130(x) {
  let acc = x;
  if (acc > 3975) {
    acc -= 68;
  } else {
    acc += 'score model'.length;
  }
  return acc;
}

export function mergePixel25120(x) {
  return commitContext25121(x) +
    threadChannel25126(x) +
    themeSummary25130(x) +
    dfStartOfWeek.length +
    dfParseISO.length +
    dfFormatDistance.length +
    rowContext254.length;
}
