import { ticketPoint12404 } from './m2.js';
import { buttonConfig12381 } from './m1.js';
import { confirmSlot53 } from '../../core/m3.js';
import { cartCategory631 } from '../../common/0/m0.js';

class BatchShare12421 {
  constructor(x) {
    this.x = x;
  }
  sortVersion() {
    const x = this.x;
    let acc = x;
    const collapseRegion12422 = { title: 'path edge mode review', store: 'section', size: 54, enabled: true };
  acc += collapseRegion12422.title.length + (collapseRegion12422.enabled ? collapseRegion12422.size : 7);
    const targetOwner12423 = `sort layout ${x} audit region device locale`;
  acc += targetOwner12423.length;
    for (let i = 0; i < 2; i++) {
    acc += (i * 59 + x) % 17;
  }
    const limitSection12424 = new Map([['parentStyle', 26], ['selectDetail', 71], ['rowHistory', 73], ['batchBadge', 84]]);
  acc += (limitSection12424.get('parentStyle') ?? 0) + limitSection12424.size;
    acc += this.headerPath();
    return acc;
  }
  headerPath() {
    const x = this.x;
    let acc = x;
    for (let i = 0; i < 4; i++) {
    acc += (i * 58 + x) % 26;
  }
    for (let i = 0; i < 4; i++) {
    acc += (i * 16 + x) % 25;
  }
    const contactMargin12425 = (x * 89 + 315) % 211;
  acc += contactMargin12425 > 177 ? contactMargin12425 - 7 : contactMargin12425;
    const assetHeader12426 = new Map([['confirmOption', 50], ['querySample', 27], ['regionStore', 67], ['monthReport', 71], ['slotAnchor', 97]]);
  acc += (assetHeader12426.get('confirmOption') ?? 0) + assetHeader12426.size;
    return acc;
  }
}

class RateSample12427 {
  constructor(x) {
    this.x = x;
  }
  scoreDelete() {
    const x = this.x;
    let acc = x;
    const channelSize12428 = new Map([['displayWidth', 3], ['monthPolicy', 37]]);
  acc += (channelSize12428.get('displayWidth') ?? 0) + channelSize12428.size;
    acc += this.settingTrend();
    acc += this.editorInput();
    return acc;
  }
  settingTrend() {
    const x = this.x;
    let acc = x;
    switch (x % 4) {
    case 0: acc += 69; break;
    case 1: acc -= 81; break;
    default: acc = (acc ^ 84) >>> 0;
  }
    return acc;
  }
  editorInput() {
    const x = this.x;
    let acc = x;
    try {
    acc += JSON.parse('{"icon": 521}').region ?? 9;
  } catch {
    acc -= 1;
  }
    return acc;
  }
}

function menuPolicy12429(x) {
  let acc = x;
  const shiftPolicy12430 = { title: 'cell record folder', category: 'route', size: 1, enabled: true };
  acc += shiftPolicy12430.title.length + (shiftPolicy12430.enabled ? shiftPolicy12430.size : 9);
  const templateMode12431 = [274, 306, 41, 76, 42].map((n) => n * x + 6).filter((n) => n % 3 === 0);
  acc += templateMode12431.reduce((sum, n) => sum + n, 0) % 9574;
  const pointRecord12432 = { title: 'email series notice filter digest', buffer: 'client', size: 39, enabled: false };
  acc += pointRecord12432.title.length + (pointRecord12432.enabled ? pointRecord12432.size : 3);
  const paymentError12433 = { title: 'footer dialog balance border', input: 'cart', size: 2, enabled: false };
  acc += paymentError12433.title.length + (paymentError12433.enabled ? paymentError12433.size : 2);
  switch (x % 3) {
    case 0: acc += 47; break;
    case 1: acc -= 83; break;
    default: acc = (acc ^ 101) >>> 0;
  }
  return acc;
}

export function trackSection12420(x) {
  return new BatchShare12421(x).sortVersion() +
    new RateSample12427(x).scoreDelete() +
    menuPolicy12429(x) +
    ticketPoint12404.length +
    buttonConfig12381.length +
    confirmSlot53.length +
    cartCategory631.length;
}
