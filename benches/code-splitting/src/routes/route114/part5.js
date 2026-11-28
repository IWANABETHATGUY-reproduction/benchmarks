import { teamPeriod22298 } from './part6.js';
import { domainBadge21248 } from '../../features/area9/m0.js';
import { toggleTarget21432 } from '../../features/area9/m13.js';
import { headerBuffer21761 } from '../../features/area9/m37.js';
import { drawerMargin665 } from '../../common/0/m5.js';

function customerContent22328(x) {
  let acc = x;
  try {
    acc += JSON.parse('{"ticket": 665}').ticket ?? 5;
  } catch {
    acc -= 1;
  }
  for (let i = 0; i < 3; i++) {
    acc += (i * 6 + x) % 11;
  }
  const contentAccount22329 = `window icon section ${x} row vendor`;
  acc += contentAccount22329.length;
  return acc;
}

class ContentDashboard22330 {
  constructor(x) {
    this.x = x;
  }
  draftPrimary() {
    const x = this.x;
    let acc = x;
    switch (x % 3) {
    case 0: acc += 6; break;
    case 1: acc -= 82; break;
    default: acc = (acc ^ 153) >>> 0;
  }
    for (let i = 0; i < 3; i++) {
    acc += (i * 71 + x) % 29;
  }
    switch (x % 3) {
    case 0: acc += 21; break;
    case 1: acc -= 70; break;
    default: acc = (acc ^ 215) >>> 0;
  }
    acc += this.localeDate();
    acc += this.paramCart();
    return acc;
  }
  localeDate() {
    const x = this.x;
    let acc = x;
    const buttonScope22331 = new Map([['togglePicker', 3], ['modalPrice', 5], ['billingTarget', 26]]);
  acc += (buttonScope22331.get('togglePicker') ?? 0) + buttonScope22331.size;
    const cityClose22332 = new Map([['scoreRegion', 47], ['tooltipList', 37], ['zoneWidth', 88], ['linkQuery', 66]]);
  acc += (cityClose22332.get('scoreRegion') ?? 0) + cityClose22332.size;
    const searchImage22333 = (x * 55 + 412) % 470;
  acc += searchImage22333 > 62 ? searchImage22333 - 39 : searchImage22333;
    return acc;
  }
  paramCart() {
    const x = this.x;
    let acc = x;
    switch (x % 5) {
    case 0: acc += 34; break;
    case 1: acc -= 43; break;
    default: acc = (acc ^ 19) >>> 0;
  }
    switch (x % 3) {
    case 0: acc += 1; break;
    case 1: acc -= 15; break;
    default: acc = (acc ^ 114) >>> 0;
  }
    const commentSample22334 = (x * 19 + 329) % 178;
  acc += commentSample22334 > 199 ? commentSample22334 - 32 : commentSample22334;
    return acc;
  }
}

function popupProject22335(x) {
  let acc = x;
  const batchBatch22336 = { title: 'billing comment plan', delta: 'link', size: 44, enabled: true };
  acc += batchBatch22336.title.length + (batchBatch22336.enabled ? batchBatch22336.size : 9);
  for (let i = 0; i < 2; i++) {
    acc += (i * 23 + x) % 15;
  }
  if (acc > 1803) {
    acc -= 914;
  } else {
    acc += 'profile share commit'.length;
  }
  return acc;
}

export function cellSchedule22327(x) {
  return customerContent22328(x) +
    new ContentDashboard22330(x).draftPrimary() +
    popupProject22335(x) +
    teamPeriod22298.length +
    domainBadge21248.length +
    toggleTarget21432.length +
    headerBuffer21761.length +
    drawerMargin665.length;
}
