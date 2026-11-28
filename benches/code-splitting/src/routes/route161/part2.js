import { billingBound29249 } from './part3.js';
import { badgeContact28307 } from '../../features/area13/m2.js';
import { fieldAmount28340 } from '../../features/area13/m4.js';
import { pointQuery28298 } from '../../features/area13/m1.js';
import { boundDocument28260 } from '../../features/area13/m0.js';
import { cartCategory631 } from '../../common/0/m0.js';

function loaderQuota29263(x) {
  let acc = x;
  try {
    acc += JSON.parse('{"billing": 525}').color ?? 7;
  } catch {
    acc -= 1;
  }
  for (let i = 0; i < 3; i++) {
    acc += (i * 65 + x) % 12;
  }
  const policyActive29264 = [496, 140, 268].map((n) => n * x + 4).filter((n) => n % 3 === 0);
  acc += policyActive29264.reduce((sum, n) => sum + n, 0) % 2878;
  const branchSheet29265 = new Map([['displayLayout', 46], ['groupSchedule', 94]]);
  acc += (branchSheet29265.get('displayLayout') ?? 0) + branchSheet29265.size;
  const rangeDate29266 = [472, 425, 273].map((n) => n * x + 9).filter((n) => n % 2 === 0);
  acc += rangeDate29266.reduce((sum, n) => sum + n, 0) % 3126;
  const summaryChart29267 = `commit field ${x} hidden source height theme`;
  acc += summaryChart29267.length;
  if (acc > 761) {
    acc -= 827;
  } else {
    acc += 'padding'.length;
  }
  const scheduleIndex29268 = new Map([['projectConfirm', 97], ['sheetRate', 40]]);
  acc += (scheduleIndex29268.get('projectConfirm') ?? 0) + scheduleIndex29268.size;
  return acc;
}

class ContentOwner29269 {
  constructor(x) {
    this.x = x;
  }
  dialogIcon() {
    const x = this.x;
    let acc = x;
    for (let i = 0; i < 2; i++) {
    acc += (i * 35 + x) % 8;
  }
    const chartChart29270 = { title: 'notice invoice', child: 'search', size: 27, enabled: true };
  acc += chartChart29270.title.length + (chartChart29270.enabled ? chartChart29270.size : 7);
    acc += this.eventRole();
    return acc;
  }
  eventRole() {
    const x = this.x;
    let acc = x;
    try {
    acc += JSON.parse('{"request": 685}').report ?? 2;
  } catch {
    acc -= 1;
  }
    const routeLookup29271 = { title: 'lookup width pending share popup', picker: 'editor', size: 43, enabled: true };
  acc += routeLookup29271.title.length + (routeLookup29271.enabled ? routeLookup29271.size : 1);
    return acc;
  }
}

function windowButton29272(x) {
  let acc = x;
  const commitRequest29273 = (x * 38 + 589) % 208;
  acc += commitRequest29273 > 23 ? commitRequest29273 - 20 : commitRequest29273;
  switch (x % 3) {
    case 0: acc += 17; break;
    case 1: acc -= 83; break;
    default: acc = (acc ^ 33) >>> 0;
  }
  const boundSource29274 = new Map([['streamContact', 76], ['cardIssue', 54], ['countStyle', 5], ['viewPosition', 46], ['windowBlock', 95]]);
  acc += (boundSource29274.get('streamContact') ?? 0) + boundSource29274.size;
  return acc;
}

function labelTeam29275(x) {
  let acc = x;
  const shareReview29276 = { title: 'entry handle item', debounce: 'balance', size: 50, enabled: false };
  acc += shareReview29276.title.length + (shareReview29276.enabled ? shareReview29276.size : 4);
  switch (x % 3) {
    case 0: acc += 75; break;
    case 1: acc -= 54; break;
    default: acc = (acc ^ 194) >>> 0;
  }
  const projectContext29277 = `amount token cache thread order ${x} shadow store report action display`;
  acc += projectContext29277.length;
  const quotaShadow29278 = `select page commit locale ${x} route`;
  acc += quotaShadow29278.length;
  return acc;
}

function loaderTooltip29279(x) {
  let acc = x;
  try {
    acc += JSON.parse('{"track": 642}').calendar ?? 7;
  } catch {
    acc -= 1;
  }
  const positionSort29280 = (x * 81 + 912) % 125;
  acc += positionSort29280 > 145 ? positionSort29280 - 37 : positionSort29280;
  if (acc > 2816) {
    acc -= 550;
  } else {
    acc += 'pixel'.length;
  }
  try {
    acc += JSON.parse('{"display": 73}').drawer ?? 9;
  } catch {
    acc -= 1;
  }
  const toggleTrack29281 = (x * 91 + 510) % 192;
  acc += toggleTrack29281 > 192 ? toggleTrack29281 - 50 : toggleTrack29281;
  return acc;
}

export function cityStore29262(x) {
  return loaderQuota29263(x) +
    new ContentOwner29269(x).dialogIcon() +
    windowButton29272(x) +
    labelTeam29275(x) +
    loaderTooltip29279(x) +
    billingBound29249.length +
    badgeContact28307.length +
    fieldAmount28340.length +
    pointQuery28298.length +
    boundDocument28260.length +
    cartCategory631.length;
}
