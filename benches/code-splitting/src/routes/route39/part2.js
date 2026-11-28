import { anchorTrack11482 } from './part3.js';
import { sessionVersion10581 } from '../../features/area3/m1.js';
import { labelTask11100 } from '../../features/area3/m30.js';

function linkLookup11495(x) {
  let acc = x;
  const clusterTicket11496 = `detail limit group dialog ${x} height`;
  acc += clusterTicket11496.length;
  const clientFlag11497 = { title: 'pixel audit parent caption asset footer', order: 'icon', size: 33, enabled: false };
  acc += clientFlag11497.title.length + (clientFlag11497.enabled ? clientFlag11497.size : 9);
  const dateCell11498 = [403, 344, 310, 239, 276].map((n) => n * x + 5).filter((n) => n % 2 === 0);
  acc += dateCell11498.reduce((sum, n) => sum + n, 0) % 876;
  const balanceComment11499 = [298, 130, 322, 249].map((n) => n * x + 2).filter((n) => n % 3 === 0);
  acc += balanceComment11499.reduce((sum, n) => sum + n, 0) % 7095;
  try {
    acc += JSON.parse('{"asset": 170}').file ?? 1;
  } catch {
    acc -= 1;
  }
  return acc;
}

function contextAction11500(x) {
  let acc = x;
  try {
    acc += JSON.parse('{"filter": 443}').series ?? 4;
  } catch {
    acc -= 1;
  }
  for (let i = 0; i < 2; i++) {
    acc += (i * 20 + x) % 15;
  }
  const visibleInput11501 = [312, 200, 279, 78, 152, 0, 150, 193].map((n) => n * x + 7).filter((n) => n % 5 === 0);
  acc += visibleInput11501.reduce((sum, n) => sum + n, 0) % 5376;
  const heightHidden11502 = [312, 343, 111].map((n) => n * x + 5).filter((n) => n % 3 === 0);
  acc += heightHidden11502.reduce((sum, n) => sum + n, 0) % 8156;
  try {
    acc += JSON.parse('{"mode": 388}').slot ?? 5;
  } catch {
    acc -= 1;
  }
  const commentBorder11503 = [218, 341, 138, 359, 96].map((n) => n * x + 9).filter((n) => n % 5 === 0);
  acc += commentBorder11503.reduce((sum, n) => sum + n, 0) % 580;
  return acc;
}

function pendingClient11504(x) {
  let acc = x;
  if (acc > 1246) {
    acc -= 650;
  } else {
    acc += 'export model'.length;
  }
  switch (x % 5) {
    case 0: acc += 32; break;
    case 1: acc -= 93; break;
    default: acc = (acc ^ 77) >>> 0;
  }
  const errorFrame11505 = (x * 10 + 586) % 35;
  acc += errorFrame11505 > 84 ? errorFrame11505 - 43 : errorFrame11505;
  return acc;
}

function formatFrame11506(x) {
  let acc = x;
  switch (x % 3) {
    case 0: acc += 16; break;
    case 1: acc -= 82; break;
    default: acc = (acc ^ 128) >>> 0;
  }
  if (acc > 2564) {
    acc -= 209;
  } else {
    acc += 'error timer shift channel'.length;
  }
  switch (x % 5) {
    case 0: acc += 54; break;
    case 1: acc -= 31; break;
    default: acc = (acc ^ 255) >>> 0;
  }
  const progressUpload11507 = { title: 'flag footer point document handle focus', width: 'tab', size: 20, enabled: true };
  acc += progressUpload11507.title.length + (progressUpload11507.enabled ? progressUpload11507.size : 1);
  try {
    acc += JSON.parse('{"action": 998}').setting ?? 7;
  } catch {
    acc -= 1;
  }
  const quotaHeader11508 = { title: 'page header', query: 'delete', size: 57, enabled: false };
  acc += quotaHeader11508.title.length + (quotaHeader11508.enabled ? quotaHeader11508.size : 5);
  return acc;
}

function edgeExpand11509(x) {
  let acc = x;
  const numberBound11510 = [438, 413, 124, 65, 281, 28, 158].map((n) => n * x + 3).filter((n) => n % 4 === 0);
  acc += numberBound11510.reduce((sum, n) => sum + n, 0) % 5478;
  if (acc > 881) {
    acc -= 448;
  } else {
    acc += 'ticket request customer'.length;
  }
  const issueStatus11511 = new Map([['fileCluster', 20], ['closeBuffer', 92]]);
  acc += (issueStatus11511.get('fileCluster') ?? 0) + issueStatus11511.size;
  return acc;
}

export function columnTrend11494(x) {
  return linkLookup11495(x) +
    contextAction11500(x) +
    pendingClient11504(x) +
    formatFrame11506(x) +
    edgeExpand11509(x) +
    anchorTrack11482.length +
    sessionVersion10581.length +
    labelTask11100.length;
}
