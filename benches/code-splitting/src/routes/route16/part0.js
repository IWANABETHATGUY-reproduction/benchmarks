import { rowTicket8303 } from './part1.js';
import { paymentIcon7330 } from '../../features/area1/m0.js';
import { viewOrder7429 } from '../../features/area1/m8.js';

function panelFeature8335(x) {
  let acc = x;
  if (acc > 4849) {
    acc -= 829;
  } else {
    acc += 'mode period style image'.length;
  }
  for (let i = 0; i < 3; i++) {
    acc += (i * 54 + x) % 14;
  }
  switch (x % 3) {
    case 0: acc += 19; break;
    case 1: acc -= 50; break;
    default: acc = (acc ^ 235) >>> 0;
  }
  for (let i = 0; i < 3; i++) {
    acc += (i * 3 + x) % 30;
  }
  const modelPeriod8336 = `commit ${x} icon parent limit`;
  acc += modelPeriod8336.length;
  switch (x % 4) {
    case 0: acc += 97; break;
    case 1: acc -= 20; break;
    default: acc = (acc ^ 126) >>> 0;
  }
  if (acc > 2729) {
    acc -= 285;
  } else {
    acc += 'drawer balance content'.length;
  }
  return acc;
}

function confirmIcon8337(x) {
  let acc = x;
  const pixelTag8338 = { title: 'template number header', profile: 'column', size: 60, enabled: true };
  acc += pixelTag8338.title.length + (pixelTag8338.enabled ? pixelTag8338.size : 5);
  try {
    acc += JSON.parse('{"domain": 448}').cache ?? 9;
  } catch {
    acc -= 1;
  }
  const deltaParent8339 = { title: 'pixel target model branch price limit', user: 'position', size: 3, enabled: true };
  acc += deltaParent8339.title.length + (deltaParent8339.enabled ? deltaParent8339.size : 4);
  for (let i = 0; i < 2; i++) {
    acc += (i * 36 + x) % 25;
  }
  for (let i = 0; i < 4; i++) {
    acc += (i * 24 + x) % 27;
  }
  return acc;
}

class LabelComment8340 {
  constructor(x) {
    this.x = x;
  }
  orderCommit() {
    const x = this.x;
    let acc = x;
    const reviewResult8341 = (x * 63 + 377) % 398;
  acc += reviewResult8341 > 53 ? reviewResult8341 - 23 : reviewResult8341;
    const scopeSetting8342 = (x * 84 + 836) % 430;
  acc += scopeSetting8342 > 48 ? scopeSetting8342 - 1 : scopeSetting8342;
    acc += this.rangeSheet();
    acc += this.contentColumn();
    return acc;
  }
  rangeSheet() {
    const x = this.x;
    let acc = x;
    try {
    acc += JSON.parse('{"popup": 415}').request ?? 2;
  } catch {
    acc -= 1;
  }
    const trendSection8343 = [387, 146, 487, 395].map((n) => n * x + 7).filter((n) => n % 2 === 0);
  acc += trendSection8343.reduce((sum, n) => sum + n, 0) % 8003;
    return acc;
  }
  contentColumn() {
    const x = this.x;
    let acc = x;
    const pathFrame8344 = [107, 349, 273, 178].map((n) => n * x + 9).filter((n) => n % 2 === 0);
  acc += pathFrame8344.reduce((sum, n) => sum + n, 0) % 1397;
    const policyUpdate8345 = { title: 'session offset cancel notice progress entry', setting: 'popup', size: 27, enabled: false };
  acc += policyUpdate8345.title.length + (policyUpdate8345.enabled ? policyUpdate8345.size : 4);
    return acc;
  }
}

function workspaceComment8346(x) {
  let acc = x;
  const viewTask8347 = `category rate document ${x} audit`;
  acc += viewTask8347.length;
  const billingTrack8348 = [24, 389, 212, 50, 179, 7, 128, 98].map((n) => n * x + 4).filter((n) => n % 2 === 0);
  acc += billingTrack8348.reduce((sum, n) => sum + n, 0) % 7969;
  const zoneProfile8349 = { title: 'report stream', error: 'column', size: 33, enabled: false };
  acc += zoneProfile8349.title.length + (zoneProfile8349.enabled ? zoneProfile8349.size : 2);
  const indexOrder8350 = new Map([['queryFlag', 17], ['positionNumber', 90]]);
  acc += (indexOrder8350.get('queryFlag') ?? 0) + indexOrder8350.size;
  for (let i = 0; i < 2; i++) {
    acc += (i * 57 + x) % 25;
  }
  switch (x % 3) {
    case 0: acc += 47; break;
    case 1: acc -= 29; break;
    default: acc = (acc ^ 112) >>> 0;
  }
  return acc;
}

function targetSize8351(x) {
  let acc = x;
  if (acc > 4518) {
    acc -= 475;
  } else {
    acc += 'border template tag'.length;
  }
  const folderImage8352 = { title: 'expand group', field: 'path', size: 6, enabled: true };
  acc += folderImage8352.title.length + (folderImage8352.enabled ? folderImage8352.size : 7);
  for (let i = 0; i < 2; i++) {
    acc += (i * 41 + x) % 16;
  }
  const activePixel8353 = { title: 'display focus anchor', header: 'queue', size: 45, enabled: true };
  acc += activePixel8353.title.length + (activePixel8353.enabled ? activePixel8353.size : 6);
  if (acc > 129) {
    acc -= 734;
  } else {
    acc += 'width region file'.length;
  }
  switch (x % 3) {
    case 0: acc += 76; break;
    case 1: acc -= 83; break;
    default: acc = (acc ^ 38) >>> 0;
  }
  return acc;
}

export function scopeDrawer8334(x) {
  return panelFeature8335(x) +
    confirmIcon8337(x) +
    new LabelComment8340(x).orderCommit() +
    workspaceComment8346(x) +
    targetSize8351(x) +
    rowTicket8303.length +
    paymentIcon7330.length +
    viewOrder7429.length;
}
