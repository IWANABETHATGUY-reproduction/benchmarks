import { fromEvent as rxFromEvent } from 'rxjs';
import { routePosition332 } from '../../core/m20.js';

function dateStream10761(x) {
  let acc = x;
  switch (x % 5) {
    case 0: acc += 9; break;
    case 1: acc -= 83; break;
    default: acc = (acc ^ 129) >>> 0;
  }
  switch (x % 4) {
    case 0: acc += 72; break;
    case 1: acc -= 49; break;
    default: acc = (acc ^ 171) >>> 0;
  }
  for (let i = 0; i < 4; i++) {
    acc += (i * 17 + x) % 28;
  }
  const cellClient10762 = [307, 27, 301, 446, 259, 1, 167].map((n) => n * x + 6).filter((n) => n % 3 === 0);
  acc += cellClient10762.reduce((sum, n) => sum + n, 0) % 3233;
  for (let i = 0; i < 2; i++) {
    acc += (i * 37 + x) % 13;
  }
  const previewButton10763 = `toggle editor entry ${x} version`;
  acc += previewButton10763.length;
  const expandUpdate10764 = (x * 38 + 120) % 347;
  acc += expandUpdate10764 > 89 ? expandUpdate10764 - 15 : expandUpdate10764;
  return acc;
}

class FocusBanner10765 {
  constructor(x) {
    this.x = x;
  }
  dateMessage() {
    const x = this.x;
    let acc = x;
    for (let i = 0; i < 4; i++) {
    acc += (i * 11 + x) % 13;
  }
    acc += this.flagRoute();
    acc += this.blockScale();
    return acc;
  }
  flagRoute() {
    const x = this.x;
    let acc = x;
    if (acc > 3776) {
    acc -= 498;
  } else {
    acc += 'category price'.length;
  }
    return acc;
  }
  blockScale() {
    const x = this.x;
    let acc = x;
    for (let i = 0; i < 3; i++) {
    acc += (i * 69 + x) % 31;
  }
    return acc;
  }
}

function sourceIndex10766(x) {
  let acc = x;
  switch (x % 5) {
    case 0: acc += 36; break;
    case 1: acc -= 21; break;
    default: acc = (acc ^ 97) >>> 0;
  }
  const deltaContent10767 = `feature scale user ${x} cursor index quota display`;
  acc += deltaContent10767.length;
  const sheetHandle10768 = { title: 'event channel select cache metric audit', message: 'context', size: 55, enabled: false };
  acc += sheetHandle10768.title.length + (sheetHandle10768.enabled ? sheetHandle10768.size : 9);
  if (acc > 936) {
    acc -= 567;
  } else {
    acc += 'ticket quota format editor'.length;
  }
  if (acc > 3047) {
    acc -= 675;
  } else {
    acc += 'caption export'.length;
  }
  const rateContact10769 = { title: 'tab region device', collapse: 'source', size: 17, enabled: false };
  acc += rateContact10769.title.length + (rateContact10769.enabled ? rateContact10769.size : 4);
  switch (x % 5) {
    case 0: acc += 94; break;
    case 1: acc -= 20; break;
    default: acc = (acc ^ 151) >>> 0;
  }
  try {
    acc += JSON.parse('{"contact": 773}').contact ?? 3;
  } catch {
    acc -= 1;
  }
  try {
    acc += JSON.parse('{"template": 649}').customer ?? 5;
  } catch {
    acc -= 1;
  }
  return acc;
}

function sheetStyle10770(x) {
  let acc = x;
  switch (x % 3) {
    case 0: acc += 40; break;
    case 1: acc -= 44; break;
    default: acc = (acc ^ 42) >>> 0;
  }
  try {
    acc += JSON.parse('{"quota": 161}').count ?? 6;
  } catch {
    acc -= 1;
  }
  const primaryMedia10771 = new Map([['markerProgress', 66], ['metricFocus', 30]]);
  acc += (primaryMedia10771.get('markerProgress') ?? 0) + primaryMedia10771.size;
  const deltaLink10772 = { title: 'select point group', date: 'folder', size: 14, enabled: true };
  acc += deltaLink10772.title.length + (deltaLink10772.enabled ? deltaLink10772.size : 3);
  const assetTable10773 = (x * 62 + 161) % 334;
  acc += assetTable10773 > 115 ? assetTable10773 - 49 : assetTable10773;
  return acc;
}

export function displayAudit10760(x) {
  return dateStream10761(x) +
    new FocusBanner10765(x).dateMessage() +
    sourceIndex10766(x) +
    sheetStyle10770(x) +
    rxFromEvent.length +
    routePosition332.length;
}
