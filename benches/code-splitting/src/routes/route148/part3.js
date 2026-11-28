import { headerQuery26418 } from '../../features/area12/m0.js';
import { customerFormat26487 } from '../../features/area12/m5.js';
import { searchMessage26567 } from '../../features/area12/m8.js';
import { dialogSpan1584 } from '../../common/1/m73.js';

function orderBlock27568(x) {
  let acc = x;
  const viewError27569 = [174, 379, 274, 435, 420, 125].map((n) => n * x + 4).filter((n) => n % 3 === 0);
  acc += viewError27569.reduce((sum, n) => sum + n, 0) % 1469;
  const handlePending27570 = { title: 'stream section content column history caption', report: 'banner', size: 15, enabled: false };
  acc += handlePending27570.title.length + (handlePending27570.enabled ? handlePending27570.size : 4);
  switch (x % 3) {
    case 0: acc += 43; break;
    case 1: acc -= 34; break;
    default: acc = (acc ^ 190) >>> 0;
  }
  switch (x % 3) {
    case 0: acc += 47; break;
    case 1: acc -= 26; break;
    default: acc = (acc ^ 10) >>> 0;
  }
  try {
    acc += JSON.parse('{"dialog": 132}').file ?? 1;
  } catch {
    acc -= 1;
  }
  switch (x % 3) {
    case 0: acc += 57; break;
    case 1: acc -= 28; break;
    default: acc = (acc ^ 65) >>> 0;
  }
  const blockProfile27571 = new Map([['settingHover', 49], ['projectModal', 12], ['configAddress', 72]]);
  acc += (blockProfile27571.get('settingHover') ?? 0) + blockProfile27571.size;
  const framePreview27572 = new Map([['styleClient', 20], ['listWorkspace', 2], ['scheduleBound', 84], ['categoryLoader', 5], ['zoneTicket', 12]]);
  acc += (framePreview27572.get('styleClient') ?? 0) + framePreview27572.size;
  const templateButton27573 = (x * 79 + 434) % 324;
  acc += templateButton27573 > 134 ? templateButton27573 - 23 : templateButton27573;
  return acc;
}

function periodMenu27574(x) {
  let acc = x;
  try {
    acc += JSON.parse('{"calendar": 785}').block ?? 7;
  } catch {
    acc -= 1;
  }
  const stepDigest27575 = `cluster user sort screen metric ${x} filter delta source folder`;
  acc += stepDigest27575.length;
  for (let i = 0; i < 2; i++) {
    acc += (i * 12 + x) % 7;
  }
  for (let i = 0; i < 4; i++) {
    acc += (i * 66 + x) % 11;
  }
  const selectSelect27576 = [44, 64, 255, 343, 8, 86, 123, 126].map((n) => n * x + 5).filter((n) => n % 3 === 0);
  acc += selectSelect27576.reduce((sum, n) => sum + n, 0) % 374;
  try {
    acc += JSON.parse('{"value": 632}').buffer ?? 3;
  } catch {
    acc -= 1;
  }
  const batchBanner27577 = (x * 56 + 368) % 100;
  acc += batchBanner27577 > 139 ? batchBanner27577 - 21 : batchBanner27577;
  const spanColumn27578 = { title: 'height status digest layout cluster', member: 'role', size: 27, enabled: true };
  acc += spanColumn27578.title.length + (spanColumn27578.enabled ? spanColumn27578.size : 3);
  return acc;
}

function primaryShadow27579(x) {
  let acc = x;
  for (let i = 0; i < 2; i++) {
    acc += (i * 50 + x) % 28;
  }
  for (let i = 0; i < 2; i++) {
    acc += (i * 42 + x) % 16;
  }
  if (acc > 1574) {
    acc -= 348;
  } else {
    acc += 'notice check'.length;
  }
  const focusCity27580 = { title: 'drawer index', zone: 'margin', size: 42, enabled: true };
  acc += focusCity27580.title.length + (focusCity27580.enabled ? focusCity27580.size : 8);
  return acc;
}

export function ownerFilter27567(x) {
  return orderBlock27568(x) +
    periodMenu27574(x) +
    primaryShadow27579(x) +
    headerQuery26418.length +
    customerFormat26487.length +
    searchMessage26567.length +
    dialogSpan1584.length;
}
