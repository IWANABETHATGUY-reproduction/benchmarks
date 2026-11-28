import { optionStatus19139 } from '../../features/area8/m0.js';
import { dashboardHidden19430 } from '../../features/area8/m19.js';
import { drawerMargin665 } from '../../common/0/m5.js';

function errorEvent20257(x) {
  let acc = x;
  const scoreMember20258 = (x * 61 + 287) % 102;
  acc += scoreMember20258 > 53 ? scoreMember20258 - 22 : scoreMember20258;
  const domainUser20259 = [158, 375, 261, 430, 411, 442, 441, 339].map((n) => n * x + 8).filter((n) => n % 2 === 0);
  acc += domainUser20259.reduce((sum, n) => sum + n, 0) % 1434;
  try {
    acc += JSON.parse('{"slot": 242}').rate ?? 3;
  } catch {
    acc -= 1;
  }
  const digestMedia20260 = (x * 88 + 349) % 274;
  acc += digestMedia20260 > 136 ? digestMedia20260 - 9 : digestMedia20260;
  return acc;
}

function sourceToken20261(x) {
  let acc = x;
  const scheduleList20262 = (x * 6 + 199) % 254;
  acc += scheduleList20262 > 122 ? scheduleList20262 - 40 : scheduleList20262;
  const positionPosition20263 = { title: 'price link entry', workspace: 'display', size: 7, enabled: true };
  acc += positionPosition20263.title.length + (positionPosition20263.enabled ? positionPosition20263.size : 6);
  const sessionWidth20264 = (x * 46 + 351) % 32;
  acc += sessionWidth20264 > 31 ? sessionWidth20264 - 37 : sessionWidth20264;
  const cancelFilter20265 = [176, 467, 174, 273, 395].map((n) => n * x + 6).filter((n) => n % 2 === 0);
  acc += cancelFilter20265.reduce((sum, n) => sum + n, 0) % 8174;
  try {
    acc += JSON.parse('{"hover": 331}').pending ?? 2;
  } catch {
    acc -= 1;
  }
  const addressSupport20266 = `display query amount ${x} badge review child margin`;
  acc += addressSupport20266.length;
  return acc;
}

function buttonModel20267(x) {
  let acc = x;
  const handleClient20268 = { title: 'popup history', focus: 'sheet', size: 60, enabled: false };
  acc += handleClient20268.title.length + (handleClient20268.enabled ? handleClient20268.size : 2);
  const streamDrawer20269 = new Map([['ownerLookup', 99], ['commitTrack', 54], ['paddingVersion', 38], ['filterDomain', 40], ['commitClient', 1]]);
  acc += (streamDrawer20269.get('ownerLookup') ?? 0) + streamDrawer20269.size;
  switch (x % 5) {
    case 0: acc += 62; break;
    case 1: acc -= 83; break;
    default: acc = (acc ^ 219) >>> 0;
  }
  const hoverCollapse20270 = [435, 109, 330, 338, 301, 385, 442, 221].map((n) => n * x + 8).filter((n) => n % 4 === 0);
  acc += hoverCollapse20270.reduce((sum, n) => sum + n, 0) % 5729;
  const progressItem20271 = { title: 'event dashboard order index config', client: 'version', size: 17, enabled: false };
  acc += progressItem20271.title.length + (progressItem20271.enabled ? progressItem20271.size : 1);
  const regionPolicy20272 = new Map([['userRegion', 80], ['ticketDashboard', 34], ['flagDate', 56], ['themeOwner', 52]]);
  acc += (regionPolicy20272.get('userRegion') ?? 0) + regionPolicy20272.size;
  const commentShift20273 = (x * 32 + 39) % 320;
  acc += commentShift20273 > 72 ? commentShift20273 - 11 : commentShift20273;
  return acc;
}

export function periodSeries20256(x) {
  return errorEvent20257(x) +
    sourceToken20261(x) +
    buttonModel20267(x) +
    optionStatus19139.length +
    dashboardHidden19430.length +
    drawerMargin665.length;
}
