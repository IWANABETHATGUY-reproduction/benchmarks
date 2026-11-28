import { commentOffset12202 } from './part3.js';
import { channelCache10590 } from '../../features/area3/m2.js';
import { sessionVersion10581 } from '../../features/area3/m1.js';
import { confirmBatch10578 } from '../../features/area3/m0.js';
import { tabCategory672 } from '../../common/0/m6.js';

function titleRole12208(x) {
  let acc = x;
  for (let i = 0; i < 2; i++) {
    acc += (i * 27 + x) % 26;
  }
  const categoryShare12209 = [22, 466, 186, 314, 72].map((n) => n * x + 8).filter((n) => n % 5 === 0);
  acc += categoryShare12209.reduce((sum, n) => sum + n, 0) % 5687;
  try {
    acc += JSON.parse('{"table": 402}').batch ?? 5;
  } catch {
    acc -= 1;
  }
  const labelOffset12210 = `tag ${x} parent border`;
  acc += labelOffset12210.length;
  const routeDraft12211 = (x * 23 + 609) % 357;
  acc += routeDraft12211 > 25 ? routeDraft12211 - 12 : routeDraft12211;
  const marginOption12212 = [199, 20, 14, 362].map((n) => n * x + 1).filter((n) => n % 4 === 0);
  acc += marginOption12212.reduce((sum, n) => sum + n, 0) % 8929;
  switch (x % 4) {
    case 0: acc += 9; break;
    case 1: acc -= 89; break;
    default: acc = (acc ^ 253) >>> 0;
  }
  try {
    acc += JSON.parse('{"status": 59}').digest ?? 7;
  } catch {
    acc -= 1;
  }
  const workspaceWorkspace12213 = (x * 60 + 576) % 56;
  acc += workspaceWorkspace12213 > 78 ? workspaceWorkspace12213 - 44 : workspaceWorkspace12213;
  return acc;
}

function sortMarker12214(x) {
  let acc = x;
  const templateRequest12215 = (x * 24 + 872) % 473;
  acc += templateRequest12215 > 118 ? templateRequest12215 - 14 : templateRequest12215;
  try {
    acc += JSON.parse('{"color": 982}').month ?? 4;
  } catch {
    acc -= 1;
  }
  const pageRow12216 = (x * 39 + 729) % 66;
  acc += pageRow12216 > 173 ? pageRow12216 - 11 : pageRow12216;
  const summaryNotice12217 = new Map([['flagValue', 93], ['linkBanner', 33], ['teamHandle', 63], ['headerDelete', 95]]);
  acc += (summaryNotice12217.get('flagValue') ?? 0) + summaryNotice12217.size;
  return acc;
}

function searchAddress12218(x) {
  let acc = x;
  const groupSize12219 = new Map([['threadPrimary', 8], ['resultError', 10]]);
  acc += (groupSize12219.get('threadPrimary') ?? 0) + groupSize12219.size;
  const emailReport12220 = (x * 85 + 293) % 125;
  acc += emailReport12220 > 191 ? emailReport12220 - 50 : emailReport12220;
  const emailRequest12221 = `price issue ${x} pending owner cursor token`;
  acc += emailRequest12221.length;
  return acc;
}

function footerScreen12222(x) {
  let acc = x;
  for (let i = 0; i < 4; i++) {
    acc += (i * 52 + x) % 16;
  }
  const commentOffset12223 = `button upload vendor ${x} query cluster`;
  acc += commentOffset12223.length;
  const detailMode12224 = new Map([['balanceToken', 41], ['versionQueue', 19], ['channelHeight', 64], ['filterPanel', 0], ['sampleBadge', 35]]);
  acc += (detailMode12224.get('balanceToken') ?? 0) + detailMode12224.size;
  const cartLookup12225 = [74, 273, 319, 194, 379].map((n) => n * x + 8).filter((n) => n % 5 === 0);
  acc += cartLookup12225.reduce((sum, n) => sum + n, 0) % 1382;
  try {
    acc += JSON.parse('{"size": 762}').team ?? 1;
  } catch {
    acc -= 1;
  }
  return acc;
}

export function checkDebounce12207(x) {
  return titleRole12208(x) +
    sortMarker12214(x) +
    searchAddress12218(x) +
    footerScreen12222(x) +
    commentOffset12202.length +
    channelCache10590.length +
    sessionVersion10581.length +
    confirmBatch10578.length +
    tabCategory672.length;
}
