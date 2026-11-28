import { layoutProject7483 } from '../../features/area1/m11.js';
import { groupCancel7384 } from '../../features/area1/m5.js';

function sizeLimit8121(x) {
  let acc = x;
  for (let i = 0; i < 4; i++) {
    acc += (i * 44 + x) % 16;
  }
  try {
    acc += JSON.parse('{"team": 929}').handle ?? 1;
  } catch {
    acc -= 1;
  }
  try {
    acc += JSON.parse('{"rule": 769}').layout ?? 4;
  } catch {
    acc -= 1;
  }
  const sheetBadge8122 = new Map([['dataClose', 99], ['groupOffset', 88], ['emailInvoice', 76], ['commitLookup', 86], ['deleteAudit', 25]]);
  acc += (sheetBadge8122.get('dataClose') ?? 0) + sheetBadge8122.size;
  if (acc > 2185) {
    acc -= 507;
  } else {
    acc += 'token file'.length;
  }
  return acc;
}

function bannerZone8123(x) {
  let acc = x;
  switch (x % 3) {
    case 0: acc += 96; break;
    case 1: acc -= 65; break;
    default: acc = (acc ^ 181) >>> 0;
  }
  const clusterUpdate8124 = [283, 39, 73].map((n) => n * x + 6).filter((n) => n % 5 === 0);
  acc += clusterUpdate8124.reduce((sum, n) => sum + n, 0) % 8094;
  for (let i = 0; i < 4; i++) {
    acc += (i * 24 + x) % 23;
  }
  if (acc > 1746) {
    acc -= 194;
  } else {
    acc += 'commit domain progress schedule'.length;
  }
  const routeHidden8125 = [68, 191, 144, 59, 113, 128, 190].map((n) => n * x + 9).filter((n) => n % 4 === 0);
  acc += routeHidden8125.reduce((sum, n) => sum + n, 0) % 9298;
  const configSelect8126 = `search contact size ticket ${x} option update comment dialog sort`;
  acc += configSelect8126.length;
  const parentFooter8127 = { title: 'child footer section select', label: 'content', size: 40, enabled: false };
  acc += parentFooter8127.title.length + (parentFooter8127.enabled ? parentFooter8127.size : 9);
  return acc;
}

class CacheFlag8128 {
  constructor(x) {
    this.x = x;
  }
  displayAction() {
    const x = this.x;
    let acc = x;
    try {
    acc += JSON.parse('{"field": 571}').parent ?? 3;
  } catch {
    acc -= 1;
  }
    switch (x % 3) {
    case 0: acc += 84; break;
    case 1: acc -= 76; break;
    default: acc = (acc ^ 120) >>> 0;
  }
    switch (x % 5) {
    case 0: acc += 47; break;
    case 1: acc -= 80; break;
    default: acc = (acc ^ 103) >>> 0;
  }
    for (let i = 0; i < 4; i++) {
    acc += (i * 27 + x) % 27;
  }
    const periodScore8129 = new Map([['viewMember', 13], ['requestDashboard', 35], ['scheduleMedia', 87]]);
  acc += (periodScore8129.get('viewMember') ?? 0) + periodScore8129.size;
    return acc;
  }
}

class ScopeFormat8130 {
  constructor(x) {
    this.x = x;
  }
  headerEditor() {
    const x = this.x;
    let acc = x;
    const progressTask8131 = { title: 'child page calendar workspace item', scale: 'project', size: 16, enabled: false };
  acc += progressTask8131.title.length + (progressTask8131.enabled ? progressTask8131.size : 5);
    try {
    acc += JSON.parse('{"screen": 573}').update ?? 6;
  } catch {
    acc -= 1;
  }
    acc += this.pageWidth();
    return acc;
  }
  pageWidth() {
    const x = this.x;
    let acc = x;
    const cursorTarget8132 = `card vendor sheet progress progress ${x} header badge workspace`;
  acc += cursorTarget8132.length;
    try {
    acc += JSON.parse('{"collapse": 368}').period ?? 9;
  } catch {
    acc -= 1;
  }
    return acc;
  }
}

function contextInvoice8133(x) {
  let acc = x;
  switch (x % 3) {
    case 0: acc += 5; break;
    case 1: acc -= 18; break;
    default: acc = (acc ^ 32) >>> 0;
  }
  switch (x % 3) {
    case 0: acc += 61; break;
    case 1: acc -= 32; break;
    default: acc = (acc ^ 65) >>> 0;
  }
  switch (x % 4) {
    case 0: acc += 85; break;
    case 1: acc -= 19; break;
    default: acc = (acc ^ 164) >>> 0;
  }
  return acc;
}

export function numberChild8120(x) {
  return sizeLimit8121(x) +
    bannerZone8123(x) +
    new CacheFlag8128(x).displayAction() +
    new ScopeFormat8130(x).headerEditor() +
    contextInvoice8133(x) +
    layoutProject7483.length +
    groupCancel7384.length;
}
