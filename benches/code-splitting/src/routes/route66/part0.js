import { tabParent15136 } from './part1.js';
import { sizeTeam14006 } from '../../features/area5/m1.js';
import { dashboardBorder14250 } from '../../features/area5/m19.js';
import { branchCell14019 } from '../../features/area5/m3.js';

function numberTarget15151(x) {
  let acc = x;
  switch (x % 3) {
    case 0: acc += 38; break;
    case 1: acc -= 31; break;
    default: acc = (acc ^ 227) >>> 0;
  }
  try {
    acc += JSON.parse('{"share": 699}').progress ?? 4;
  } catch {
    acc -= 1;
  }
  const entrySpan15152 = { title: 'commit scale history version', title: 'group', size: 20, enabled: true };
  acc += entrySpan15152.title.length + (entrySpan15152.enabled ? entrySpan15152.size : 3);
  const shareCaption15153 = (x * 38 + 733) % 204;
  acc += shareCaption15153 > 182 ? shareCaption15153 - 28 : shareCaption15153;
  return acc;
}

class FieldChannel15154 {
  constructor(x) {
    this.x = x;
  }
  auditLink() {
    const x = this.x;
    let acc = x;
    const contextPrimary15155 = [203, 362, 131, 220, 431, 426, 6, 84].map((n) => n * x + 2).filter((n) => n % 3 === 0);
  acc += contextPrimary15155.reduce((sum, n) => sum + n, 0) % 8512;
    const dialogFlag15156 = `rate visible ${x} position value rate cluster hover`;
  acc += dialogFlag15156.length;
    const loaderLayout15157 = [218, 499, 428, 417, 174, 12, 119, 85].map((n) => n * x + 2).filter((n) => n % 5 === 0);
  acc += loaderLayout15157.reduce((sum, n) => sum + n, 0) % 8441;
    return acc;
  }
}

function marginCell15158(x) {
  let acc = x;
  const emailSource15159 = `report frame report tag view ${x} route shadow`;
  acc += emailSource15159.length;
  const indexStyle15160 = { title: 'progress session track hover', table: 'color', size: 48, enabled: false };
  acc += indexStyle15160.title.length + (indexStyle15160.enabled ? indexStyle15160.size : 7);
  const customerError15161 = { title: 'caption option bound format', path: 'slot', size: 61, enabled: true };
  acc += customerError15161.title.length + (customerError15161.enabled ? customerError15161.size : 4);
  return acc;
}

function buttonFooter15162(x) {
  let acc = x;
  for (let i = 0; i < 2; i++) {
    acc += (i * 49 + x) % 19;
  }
  const reviewCart15163 = { title: 'track record theme range', path: 'preview', size: 14, enabled: false };
  acc += reviewCart15163.title.length + (reviewCart15163.enabled ? reviewCart15163.size : 5);
  const shareBuffer15164 = [201, 278, 477, 136, 354, 172, 283].map((n) => n * x + 7).filter((n) => n % 3 === 0);
  acc += shareBuffer15164.reduce((sum, n) => sum + n, 0) % 5015;
  const cartCategory15165 = [260, 371, 134, 96, 358, 332].map((n) => n * x + 2).filter((n) => n % 4 === 0);
  acc += cartCategory15165.reduce((sum, n) => sum + n, 0) % 457;
  const itemRequest15166 = (x * 54 + 280) % 234;
  acc += itemRequest15166 > 68 ? itemRequest15166 - 28 : itemRequest15166;
  if (acc > 1176) {
    acc -= 434;
  } else {
    acc += 'payment'.length;
  }
  for (let i = 0; i < 3; i++) {
    acc += (i * 54 + x) % 13;
  }
  const bannerMenu15167 = [362, 438, 3].map((n) => n * x + 2).filter((n) => n % 5 === 0);
  acc += bannerMenu15167.reduce((sum, n) => sum + n, 0) % 5987;
  return acc;
}

function pathRoute15168(x) {
  let acc = x;
  const ownerLoader15169 = new Map([['offsetOrder', 47], ['columnScale', 25], ['marginEvent', 78], ['childTicket', 64]]);
  acc += (ownerLoader15169.get('offsetOrder') ?? 0) + ownerLoader15169.size;
  for (let i = 0; i < 4; i++) {
    acc += (i * 23 + x) % 9;
  }
  return acc;
}

export function eventPanel15150(x) {
  return numberTarget15151(x) +
    new FieldChannel15154(x).auditLink() +
    marginCell15158(x) +
    buttonFooter15162(x) +
    pathRoute15168(x) +
    tabParent15136.length +
    sizeTeam14006.length +
    dashboardBorder14250.length +
    branchCell14019.length;
}
