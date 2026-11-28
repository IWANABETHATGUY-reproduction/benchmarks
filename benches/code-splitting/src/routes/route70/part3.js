import { ownerParent15574 } from './part4.js';
import { rateCluster14014 } from '../../features/area5/m2.js';
import { markerClose14134 } from '../../features/area5/m8.js';
import { drawerMargin665 } from '../../common/0/m5.js';

class FieldBanner15599 {
  constructor(x) {
    this.x = x;
  }
  codeBorder() {
    const x = this.x;
    let acc = x;
    const cursorProject15600 = new Map([['seriesCard', 92], ['closeBadge', 62]]);
  acc += (cursorProject15600.get('seriesCard') ?? 0) + cursorProject15600.size;
    const selectOrder15601 = [371, 227, 326].map((n) => n * x + 2).filter((n) => n % 2 === 0);
  acc += selectOrder15601.reduce((sum, n) => sum + n, 0) % 8307;
    const tooltipQuery15602 = [249, 243, 155, 451].map((n) => n * x + 3).filter((n) => n % 5 === 0);
  acc += tooltipQuery15602.reduce((sum, n) => sum + n, 0) % 2227;
    acc += this.reviewMonth();
    acc += this.captionNotice();
    return acc;
  }
  reviewMonth() {
    const x = this.x;
    let acc = x;
    for (let i = 0; i < 4; i++) {
    acc += (i * 43 + x) % 25;
  }
    const statusStyle15603 = (x * 49 + 146) % 255;
  acc += statusStyle15603 > 143 ? statusStyle15603 - 1 : statusStyle15603;
    if (acc > 3853) {
    acc -= 744;
  } else {
    acc += 'focus'.length;
  }
    return acc;
  }
  captionNotice() {
    const x = this.x;
    let acc = x;
    switch (x % 3) {
    case 0: acc += 63; break;
    case 1: acc -= 8; break;
    default: acc = (acc ^ 192) >>> 0;
  }
    const taskShare15604 = (x * 19 + 457) % 403;
  acc += taskShare15604 > 178 ? taskShare15604 - 50 : taskShare15604;
    switch (x % 5) {
    case 0: acc += 68; break;
    case 1: acc -= 86; break;
    default: acc = (acc ^ 169) >>> 0;
  }
    return acc;
  }
}

class ScopeColor15605 {
  constructor(x) {
    this.x = x;
  }
  entryShare() {
    const x = this.x;
    let acc = x;
    const zoneCategory15606 = { title: 'buffer history close limit section', shadow: 'path', size: 17, enabled: true };
  acc += zoneCategory15606.title.length + (zoneCategory15606.enabled ? zoneCategory15606.size : 4);
    for (let i = 0; i < 4; i++) {
    acc += (i * 22 + x) % 18;
  }
    try {
    acc += JSON.parse('{"status": 401}').commit ?? 9;
  } catch {
    acc -= 1;
  }
    const edgeMonth15607 = { title: 'view owner close color dashboard folder', scope: 'detail', size: 50, enabled: true };
  acc += edgeMonth15607.title.length + (edgeMonth15607.enabled ? edgeMonth15607.size : 2);
    const cityHidden15608 = { title: 'branch dialog border date template', scope: 'mode', size: 41, enabled: false };
  acc += cityHidden15608.title.length + (cityHidden15608.enabled ? cityHidden15608.size : 9);
    return acc;
  }
}

class PeriodEntry15609 {
  constructor(x) {
    this.x = x;
  }
  windowDevice() {
    const x = this.x;
    let acc = x;
    const versionFeature15610 = { title: 'close file scope comment menu', comment: 'history', size: 44, enabled: false };
  acc += versionFeature15610.title.length + (versionFeature15610.enabled ? versionFeature15610.size : 1);
    const sizeTrend15611 = [346, 415, 384, 118, 435].map((n) => n * x + 4).filter((n) => n % 4 === 0);
  acc += sizeTrend15611.reduce((sum, n) => sum + n, 0) % 2907;
    acc += this.buttonCache();
    acc += this.chartTrend();
    return acc;
  }
  buttonCache() {
    const x = this.x;
    let acc = x;
    const activeData15612 = [25, 279, 294, 120, 382, 400].map((n) => n * x + 6).filter((n) => n % 5 === 0);
  acc += activeData15612.reduce((sum, n) => sum + n, 0) % 1099;
    if (acc > 1259) {
    acc -= 393;
  } else {
    acc += 'query calendar thread'.length;
  }
    return acc;
  }
  chartTrend() {
    const x = this.x;
    let acc = x;
    const loaderRange15613 = { title: 'search delete document option result tag', scope: 'editor', size: 59, enabled: false };
  acc += loaderRange15613.title.length + (loaderRange15613.enabled ? loaderRange15613.size : 4);
    for (let i = 0; i < 4; i++) {
    acc += (i * 37 + x) % 17;
  }
    return acc;
  }
}

export function searchShare15598(x) {
  return new FieldBanner15599(x).codeBorder() +
    new ScopeColor15605(x).entryShare() +
    new PeriodEntry15609(x).windowDevice() +
    ownerParent15574.length +
    rateCluster14014.length +
    markerClose14134.length +
    drawerMargin665.length;
}
