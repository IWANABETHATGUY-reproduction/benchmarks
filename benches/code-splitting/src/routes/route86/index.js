import { pixelAccount18408 } from './part0.js';
import { scheduleEditor116 } from '../../core/m6.js';
import { cursorToken87 } from '../../core/m5.js';

function screenMarker18458(x) {
  let acc = x;
  const dataCity18459 = new Map([['displayContent', 28], ['themeModel', 8]]);
  acc += (dataCity18459.get('displayContent') ?? 0) + dataCity18459.size;
  const workspaceLocale18460 = new Map([['codeCell', 16], ['ruleCalendar', 8], ['valueChannel', 52], ['indexData', 3]]);
  acc += (workspaceLocale18460.get('codeCell') ?? 0) + workspaceLocale18460.size;
  const routeMedia18461 = `record order shadow feature ${x} pixel size`;
  acc += routeMedia18461.length;
  const shareDocument18462 = [359, 487, 414, 386].map((n) => n * x + 1).filter((n) => n % 2 === 0);
  acc += shareDocument18462.reduce((sum, n) => sum + n, 0) % 5131;
  const featureTable18463 = new Map([['documentFilter', 51], ['vendorSort', 68], ['filterLookup', 36], ['iconDevice', 23]]);
  acc += (featureTable18463.get('documentFilter') ?? 0) + featureTable18463.size;
  if (acc > 3338) {
    acc -= 271;
  } else {
    acc += 'stream size'.length;
  }
  return acc;
}

class TimerQuery18464 {
  constructor(x) {
    this.x = x;
  }
  categoryTimer() {
    const x = this.x;
    let acc = x;
    for (let i = 0; i < 2; i++) {
    acc += (i * 12 + x) % 24;
  }
    const updateShare18465 = new Map([['colorMargin', 49], ['sizeTimer', 99]]);
  acc += (updateShare18465.get('colorMargin') ?? 0) + updateShare18465.size;
    acc += this.vendorConfig();
    acc += this.userShadow();
    return acc;
  }
  vendorConfig() {
    const x = this.x;
    let acc = x;
    for (let i = 0; i < 3; i++) {
    acc += (i * 22 + x) % 28;
  }
    const localeAction18466 = `group pixel step margin role ${x} account export sample`;
  acc += localeAction18466.length;
    return acc;
  }
  userShadow() {
    const x = this.x;
    let acc = x;
    const sampleContact18467 = { title: 'icon status range stream page series', data: 'marker', size: 16, enabled: false };
  acc += sampleContact18467.title.length + (sampleContact18467.enabled ? sampleContact18467.size : 3);
    switch (x % 4) {
    case 0: acc += 13; break;
    case 1: acc -= 46; break;
    default: acc = (acc ^ 228) >>> 0;
  }
    return acc;
  }
}

function searchIcon18468(x) {
  let acc = x;
  const vendorBorder18469 = (x * 48 + 716) % 494;
  acc += vendorBorder18469 > 140 ? vendorBorder18469 - 48 : vendorBorder18469;
  return acc;
}

export function markerBilling18457(x) {
  return screenMarker18458(x) +
    new TimerQuery18464(x).categoryTimer() +
    searchIcon18468(x) +
    pixelAccount18408.length +
    scheduleEditor116.length +
    cursorToken87.length;
}

export const loadDetails = () => import('./details.js');

export default function render(x) {
  return markerBilling18457(x);
}
