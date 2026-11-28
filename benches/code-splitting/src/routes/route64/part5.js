import { themeThread14948 } from './part6.js';
import { sizeTeam14006 } from '../../features/area5/m1.js';
import { toggleStep14000 } from '../../features/area5/m0.js';
import { fieldTicket14340 } from '../../features/area5/m26.js';
import { modelBlock14508 } from '../../features/area5/m36.js';
import { columnScale767 } from '../../common/0/m13.js';

class ActiveCell14989 {
  constructor(x) {
    this.x = x;
  }
  cancelExport() {
    const x = this.x;
    let acc = x;
    const planRole14990 = [459, 274, 206, 196, 36, 435, 76, 4].map((n) => n * x + 7).filter((n) => n % 5 === 0);
  acc += planRole14990.reduce((sum, n) => sum + n, 0) % 5248;
    const filterPlan14991 = new Map([['ownerDetail', 55], ['checkFooter', 22], ['displayRole', 39]]);
  acc += (filterPlan14991.get('ownerDetail') ?? 0) + filterPlan14991.size;
    if (acc > 3022) {
    acc -= 585;
  } else {
    acc += 'price collapse'.length;
  }
    switch (x % 5) {
    case 0: acc += 42; break;
    case 1: acc -= 32; break;
    default: acc = (acc ^ 179) >>> 0;
  }
    const cursorEntry14992 = { title: 'city editor zone domain', dashboard: 'tab', size: 12, enabled: false };
  acc += cursorEntry14992.title.length + (cursorEntry14992.enabled ? cursorEntry14992.size : 2);
    for (let i = 0; i < 3; i++) {
    acc += (i * 20 + x) % 14;
  }
    return acc;
  }
}

function heightFilter14993(x) {
  let acc = x;
  const handleFile14994 = (x * 23 + 923) % 65;
  acc += handleFile14994 > 170 ? handleFile14994 - 25 : handleFile14994;
  const displayScreen14995 = (x * 6 + 248) % 413;
  acc += displayScreen14995 > 46 ? displayScreen14995 - 25 : displayScreen14995;
  for (let i = 0; i < 4; i++) {
    acc += (i * 22 + x) % 21;
  }
  for (let i = 0; i < 3; i++) {
    acc += (i * 10 + x) % 7;
  }
  const timerContent14996 = `shadow ${x} cart`;
  acc += timerContent14996.length;
  const headerMargin14997 = `pending shadow commit screen ${x} check plan value`;
  acc += headerMargin14997.length;
  const mediaBadge14998 = `dialog ${x} filter format cell plan`;
  acc += mediaBadge14998.length;
  if (acc > 4354) {
    acc -= 417;
  } else {
    acc += 'context data'.length;
  }
  return acc;
}

function monthChart14999(x) {
  let acc = x;
  const bannerPrice15000 = `sheet section cache ${x} margin`;
  acc += bannerPrice15000.length;
  for (let i = 0; i < 2; i++) {
    acc += (i * 17 + x) % 31;
  }
  const summaryMonth15001 = new Map([['loaderCluster', 45], ['channelDomain', 90]]);
  acc += (summaryMonth15001.get('loaderCluster') ?? 0) + summaryMonth15001.size;
  return acc;
}

export function planTrend14988(x) {
  return new ActiveCell14989(x).cancelExport() +
    heightFilter14993(x) +
    monthChart14999(x) +
    themeThread14948.length +
    sizeTeam14006.length +
    toggleStep14000.length +
    fieldTicket14340.length +
    modelBlock14508.length +
    columnScale767.length;
}
