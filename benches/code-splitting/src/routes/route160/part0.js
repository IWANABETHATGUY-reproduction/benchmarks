import { eventDate29210 } from './part1.js';
import { loaderHandle28720 } from '../../features/area13/m27.js';
import { boundDocument28260 } from '../../features/area13/m0.js';
import { frameQueue2226 } from '../../common/2/m111.js';

class SelectDialog29226 {
  constructor(x) {
    this.x = x;
  }
  monthDashboard() {
    const x = this.x;
    let acc = x;
    try {
    acc += JSON.parse('{"slot": 856}').cursor ?? 3;
  } catch {
    acc -= 1;
  }
    for (let i = 0; i < 3; i++) {
    acc += (i * 68 + x) % 11;
  }
    acc += this.regionLimit();
    acc += this.streamProgress();
    return acc;
  }
  regionLimit() {
    const x = this.x;
    let acc = x;
    switch (x % 4) {
    case 0: acc += 97; break;
    case 1: acc -= 87; break;
    default: acc = (acc ^ 238) >>> 0;
  }
    const requestLink29227 = (x * 31 + 800) % 426;
  acc += requestLink29227 > 5 ? requestLink29227 - 31 : requestLink29227;
    return acc;
  }
  streamProgress() {
    const x = this.x;
    let acc = x;
    const commitCalendar29228 = (x * 68 + 75) % 65;
  acc += commitCalendar29228 > 92 ? commitCalendar29228 - 10 : commitCalendar29228;
    const cardTicket29229 = `loader billing ${x} session parent entry offset`;
  acc += cardTicket29229.length;
    return acc;
  }
}

function zoneChart29230(x) {
  let acc = x;
  try {
    acc += JSON.parse('{"locale": 302}').payment ?? 4;
  } catch {
    acc -= 1;
  }
  const userLookup29231 = [96, 18, 373].map((n) => n * x + 8).filter((n) => n % 5 === 0);
  acc += userLookup29231.reduce((sum, n) => sum + n, 0) % 9823;
  const pendingVendor29232 = new Map([['bannerTimer', 63], ['optionMedia', 22], ['domainPolicy', 3]]);
  acc += (pendingVendor29232.get('bannerTimer') ?? 0) + pendingVendor29232.size;
  for (let i = 0; i < 2; i++) {
    acc += (i * 26 + x) % 27;
  }
  try {
    acc += JSON.parse('{"customer": 407}').confirm ?? 1;
  } catch {
    acc -= 1;
  }
  const layoutEntry29233 = new Map([['visibleHeight', 99], ['positionOffset', 28]]);
  acc += (layoutEntry29233.get('visibleHeight') ?? 0) + layoutEntry29233.size;
  return acc;
}

export function modePath29225(x) {
  return new SelectDialog29226(x).monthDashboard() +
    zoneChart29230(x) +
    eventDate29210.length +
    loaderHandle28720.length +
    boundDocument28260.length +
    frameQueue2226.length;
}
