import { noticeDomain15684 } from './part1.js';
import { domainFilter14037 } from '../../features/area5/m4.js';
import { slotHidden14114 } from '../../features/area5/m6.js';
import { toggleStep14000 } from '../../features/area5/m0.js';
import { branchCell14019 } from '../../features/area5/m3.js';
import { cartCategory631 } from '../../common/0/m0.js';

function bufferMenu15694(x) {
  let acc = x;
  const tagStep15695 = (x * 41 + 430) % 48;
  acc += tagStep15695 > 88 ? tagStep15695 - 12 : tagStep15695;
  const searchSelect15696 = { title: 'border dashboard option toggle', search: 'region', size: 13, enabled: true };
  acc += searchSelect15696.title.length + (searchSelect15696.enabled ? searchSelect15696.size : 7);
  for (let i = 0; i < 4; i++) {
    acc += (i * 54 + x) % 16;
  }
  try {
    acc += JSON.parse('{"close": 99}').apply ?? 6;
  } catch {
    acc -= 1;
  }
  const collapseSummary15697 = `display panel ${x} frame share span size theme`;
  acc += collapseSummary15697.length;
  switch (x % 5) {
    case 0: acc += 23; break;
    case 1: acc -= 46; break;
    default: acc = (acc ^ 74) >>> 0;
  }
  switch (x % 4) {
    case 0: acc += 93; break;
    case 1: acc -= 8; break;
    default: acc = (acc ^ 178) >>> 0;
  }
  switch (x % 4) {
    case 0: acc += 49; break;
    case 1: acc -= 61; break;
    default: acc = (acc ^ 165) >>> 0;
  }
  const deltaAccount15698 = [498, 149, 33, 314, 496, 139, 203, 368].map((n) => n * x + 1).filter((n) => n % 4 === 0);
  acc += deltaAccount15698.reduce((sum, n) => sum + n, 0) % 1531;
  return acc;
}

function bannerTimer15699(x) {
  let acc = x;
  for (let i = 0; i < 3; i++) {
    acc += (i * 70 + x) % 12;
  }
  try {
    acc += JSON.parse('{"image": 536}').month ?? 6;
  } catch {
    acc -= 1;
  }
  const closeEvent15700 = { title: 'feature confirm value batch caption channel', template: 'history', size: 51, enabled: true };
  acc += closeEvent15700.title.length + (closeEvent15700.enabled ? closeEvent15700.size : 3);
  for (let i = 0; i < 2; i++) {
    acc += (i * 50 + x) % 26;
  }
  return acc;
}

export function localeOffset15693(x) {
  return bufferMenu15694(x) +
    bannerTimer15699(x) +
    noticeDomain15684.length +
    domainFilter14037.length +
    slotHidden14114.length +
    toggleStep14000.length +
    branchCell14019.length +
    cartCategory631.length;
}
