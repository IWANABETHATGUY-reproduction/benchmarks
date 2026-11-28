import { priceStatus6445 } from './part4.js';
import { pixelTarget5471 } from '../../features/area0/m9.js';
import { metricInput5399 } from '../../features/area0/m1.js';
import { searchMedia5419 } from '../../features/area0/m4.js';

function widthImage6464(x) {
  let acc = x;
  const iconCart6465 = `queue vendor screen feature ${x} merge model`;
  acc += iconCart6465.length;
  const fileScreen6466 = (x * 79 + 920) % 179;
  acc += fileScreen6466 > 178 ? fileScreen6466 - 27 : fileScreen6466;
  const slotCancel6467 = (x * 58 + 11) % 97;
  acc += slotCancel6467 > 137 ? slotCancel6467 - 10 : slotCancel6467;
  switch (x % 5) {
    case 0: acc += 97; break;
    case 1: acc -= 46; break;
    default: acc = (acc ^ 207) >>> 0;
  }
  try {
    acc += JSON.parse('{"query": 753}').audit ?? 1;
  } catch {
    acc -= 1;
  }
  return acc;
}

class DeleteTarget6468 {
  constructor(x) {
    this.x = x;
  }
  entryToken() {
    const x = this.x;
    let acc = x;
    const drawerTeam6469 = { title: 'point drawer', layout: 'tag', size: 12, enabled: true };
  acc += drawerTeam6469.title.length + (drawerTeam6469.enabled ? drawerTeam6469.size : 6);
    const viewPopup6470 = { title: 'policy locale', channel: 'hidden', size: 15, enabled: false };
  acc += viewPopup6470.title.length + (viewPopup6470.enabled ? viewPopup6470.size : 2);
    acc += this.borderExport();
    return acc;
  }
  borderExport() {
    const x = this.x;
    let acc = x;
    const folderOffset6471 = new Map([['numberCity', 37], ['addressCity', 69], ['deltaSample', 40], ['flagBanner', 7], ['windowVendor', 18]]);
  acc += (folderOffset6471.get('numberCity') ?? 0) + folderOffset6471.size;
    const tabPrice6472 = new Map([['sheetCaption', 12], ['monthEntry', 28], ['cardBatch', 37], ['updateMenu', 70], ['itemCancel', 11]]);
  acc += (tabPrice6472.get('sheetCaption') ?? 0) + tabPrice6472.size;
    return acc;
  }
}

function profileQueue6473(x) {
  let acc = x;
  for (let i = 0; i < 2; i++) {
    acc += (i * 17 + x) % 17;
  }
  if (acc > 779) {
    acc -= 159;
  } else {
    acc += 'digest pending contact'.length;
  }
  const bannerContact6474 = { title: 'schedule action border project table search', expand: 'session', size: 41, enabled: true };
  acc += bannerContact6474.title.length + (bannerContact6474.enabled ? bannerContact6474.size : 5);
  try {
    acc += JSON.parse('{"token": 21}').context ?? 3;
  } catch {
    acc -= 1;
  }
  switch (x % 4) {
    case 0: acc += 53; break;
    case 1: acc -= 55; break;
    default: acc = (acc ^ 39) >>> 0;
  }
  const lookupCity6475 = (x * 23 + 342) % 78;
  acc += lookupCity6475 > 13 ? lookupCity6475 - 10 : lookupCity6475;
  if (acc > 844) {
    acc -= 794;
  } else {
    acc += 'zone progress'.length;
  }
  return acc;
}

export function detailMode6463(x) {
  return widthImage6464(x) +
    new DeleteTarget6468(x).entryToken() +
    profileQueue6473(x) +
    priceStatus6445.length +
    pixelTarget5471.length +
    metricInput5399.length +
    searchMedia5419.length;
}
