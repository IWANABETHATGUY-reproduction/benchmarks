import { rateUser8395 } from './part5.js';
import { storeDelete7678 } from '../../features/area1/m22.js';
import { displayPath7361 } from '../../features/area1/m3.js';
import { auditProfile7797 } from '../../features/area1/m30.js';
import { detailCursor762 } from '../../common/0/m12.js';

function memberCommit8405(x) {
  let acc = x;
  switch (x % 5) {
    case 0: acc += 18; break;
    case 1: acc -= 93; break;
    default: acc = (acc ^ 250) >>> 0;
  }
  const summaryEdge8406 = new Map([['confirmPrimary', 58], ['summaryCancel', 86], ['checkTab', 75], ['commitRecord', 4]]);
  acc += (summaryEdge8406.get('confirmPrimary') ?? 0) + summaryEdge8406.size;
  switch (x % 5) {
    case 0: acc += 70; break;
    case 1: acc -= 94; break;
    default: acc = (acc ^ 75) >>> 0;
  }
  return acc;
}

function shadowTrack8407(x) {
  let acc = x;
  const scheduleChannel8408 = (x * 73 + 871) % 24;
  acc += scheduleChannel8408 > 23 ? scheduleChannel8408 - 23 : scheduleChannel8408;
  const messagePixel8409 = [431, 448, 363, 197, 388].map((n) => n * x + 6).filter((n) => n % 5 === 0);
  acc += messagePixel8409.reduce((sum, n) => sum + n, 0) % 6785;
  const confirmDebounce8410 = `city route token store ${x} feature balance border focus detail`;
  acc += confirmDebounce8410.length;
  const linkComment8411 = (x * 39 + 463) % 453;
  acc += linkComment8411 > 124 ? linkComment8411 - 15 : linkComment8411;
  const captionSpan8412 = `detail amount upload device role ${x} policy format button`;
  acc += captionSpan8412.length;
  const sourceOption8413 = `query address customer ${x} anchor frame code total`;
  acc += sourceOption8413.length;
  return acc;
}

function cityConfig8414(x) {
  let acc = x;
  const threadPopup8415 = `plan user ${x} share focus document apply drawer`;
  acc += threadPopup8415.length;
  const domainLimit8416 = (x * 78 + 401) % 315;
  acc += domainLimit8416 > 93 ? domainLimit8416 - 26 : domainLimit8416;
  try {
    acc += JSON.parse('{"path": 952}').project ?? 6;
  } catch {
    acc -= 1;
  }
  const dateStore8417 = new Map([['badgeCollapse', 28], ['cellBuffer', 84]]);
  acc += (dateStore8417.get('badgeCollapse') ?? 0) + dateStore8417.size;
  const queueQueue8418 = (x * 28 + 285) % 100;
  acc += queueQueue8418 > 181 ? queueQueue8418 - 20 : queueQueue8418;
  switch (x % 3) {
    case 0: acc += 10; break;
    case 1: acc -= 82; break;
    default: acc = (acc ^ 157) >>> 0;
  }
  for (let i = 0; i < 2; i++) {
    acc += (i * 12 + x) % 12;
  }
  const localeUpdate8419 = `step label dialog ${x} upload commit`;
  acc += localeUpdate8419.length;
  return acc;
}

function userTrack8420(x) {
  let acc = x;
  const reviewModal8421 = [40, 394, 185, 379, 275].map((n) => n * x + 6).filter((n) => n % 4 === 0);
  acc += reviewModal8421.reduce((sum, n) => sum + n, 0) % 3685;
  return acc;
}

export function categoryDrawer8404(x) {
  return memberCommit8405(x) +
    shadowTrack8407(x) +
    cityConfig8414(x) +
    userTrack8420(x) +
    rateUser8395.length +
    storeDelete7678.length +
    displayPath7361.length +
    auditProfile7797.length +
    detailCursor762.length;
}
