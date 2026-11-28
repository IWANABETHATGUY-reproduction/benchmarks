import { buttonCache11978 } from './part3.js';
import { confirmBatch10578 } from '../../features/area3/m0.js';
import { trendTrack11118 } from '../../features/area3/m32.js';
import { totalUpload640 } from '../../common/0/m1.js';

function sampleFocus11987(x) {
  let acc = x;
  const themeScale11988 = { title: 'filter editor comment index role index', edge: 'row', size: 6, enabled: false };
  acc += themeScale11988.title.length + (themeScale11988.enabled ? themeScale11988.size : 8);
  if (acc > 2619) {
    acc -= 848;
  } else {
    acc += 'cluster panel'.length;
  }
  const collapseTimer11989 = new Map([['balanceRule', 35], ['offsetTooltip', 39], ['stepProgress', 49], ['digestCheck', 58], ['modeDisplay', 40]]);
  acc += (collapseTimer11989.get('balanceRule') ?? 0) + collapseTimer11989.size;
  switch (x % 4) {
    case 0: acc += 25; break;
    case 1: acc -= 57; break;
    default: acc = (acc ^ 244) >>> 0;
  }
  return acc;
}

function commitQuota11990(x) {
  let acc = x;
  for (let i = 0; i < 2; i++) {
    acc += (i * 44 + x) % 31;
  }
  for (let i = 0; i < 2; i++) {
    acc += (i * 49 + x) % 26;
  }
  const configIcon11991 = (x * 54 + 629) % 210;
  acc += configIcon11991 > 178 ? configIcon11991 - 13 : configIcon11991;
  const primaryAccount11992 = (x * 60 + 273) % 302;
  acc += primaryAccount11992 > 182 ? primaryAccount11992 - 40 : primaryAccount11992;
  return acc;
}

function priceScreen11993(x) {
  let acc = x;
  if (acc > 2517) {
    acc -= 919;
  } else {
    acc += 'version'.length;
  }
  switch (x % 4) {
    case 0: acc += 34; break;
    case 1: acc -= 86; break;
    default: acc = (acc ^ 78) >>> 0;
  }
  for (let i = 0; i < 3; i++) {
    acc += (i * 19 + x) % 29;
  }
  return acc;
}

class FileSession11994 {
  constructor(x) {
    this.x = x;
  }
  cartNumber() {
    const x = this.x;
    let acc = x;
    const closeRule11995 = (x * 75 + 447) % 141;
  acc += closeRule11995 > 76 ? closeRule11995 - 13 : closeRule11995;
    acc += this.styleLocale();
    return acc;
  }
  styleLocale() {
    const x = this.x;
    let acc = x;
    const progressDashboard11996 = [432, 314, 495, 349, 43, 59].map((n) => n * x + 3).filter((n) => n % 5 === 0);
  acc += progressDashboard11996.reduce((sum, n) => sum + n, 0) % 6104;
    return acc;
  }
}

export function localeFile11986(x) {
  return sampleFocus11987(x) +
    commitQuota11990(x) +
    priceScreen11993(x) +
    new FileSession11994(x).cartNumber() +
    buttonCache11978.length +
    confirmBatch10578.length +
    trendTrack11118.length +
    totalUpload640.length;
}
