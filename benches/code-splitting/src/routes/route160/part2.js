import { exportHandle29197 } from './part3.js';
import { supportTab28506 } from '../../features/area13/m16.js';
import { pointQuery28298 } from '../../features/area13/m1.js';
import { badgeContact28307 } from '../../features/area13/m2.js';
import { linkWindow28822 } from '../../features/area13/m37.js';

function confirmProject29201(x) {
  let acc = x;
  const spanCollapse29202 = (x * 21 + 956) % 325;
  acc += spanCollapse29202 > 114 ? spanCollapse29202 - 49 : spanCollapse29202;
  const panelPosition29203 = new Map([['focusExpand', 55], ['childTeam', 33]]);
  acc += (panelPosition29203.get('focusExpand') ?? 0) + panelPosition29203.size;
  switch (x % 3) {
    case 0: acc += 61; break;
    case 1: acc -= 58; break;
    default: acc = (acc ^ 26) >>> 0;
  }
  try {
    acc += JSON.parse('{"anchor": 545}').layout ?? 7;
  } catch {
    acc -= 1;
  }
  const shareUpdate29204 = { title: 'invoice scale month', input: 'total', size: 24, enabled: false };
  acc += shareUpdate29204.title.length + (shareUpdate29204.enabled ? shareUpdate29204.size : 7);
  return acc;
}

function auditStatus29205(x) {
  let acc = x;
  try {
    acc += JSON.parse('{"series": 391}').rule ?? 8;
  } catch {
    acc -= 1;
  }
  const domainFrame29206 = (x * 77 + 745) % 246;
  acc += domainFrame29206 > 5 ? domainFrame29206 - 39 : domainFrame29206;
  try {
    acc += JSON.parse('{"range": 868}').input ?? 9;
  } catch {
    acc -= 1;
  }
  return acc;
}

function branchUser29207(x) {
  let acc = x;
  for (let i = 0; i < 2; i++) {
    acc += (i * 3 + x) % 30;
  }
  switch (x % 5) {
    case 0: acc += 99; break;
    case 1: acc -= 43; break;
    default: acc = (acc ^ 179) >>> 0;
  }
  if (acc > 3175) {
    acc -= 211;
  } else {
    acc += 'field'.length;
  }
  if (acc > 3697) {
    acc -= 868;
  } else {
    acc += 'offset upload number plan'.length;
  }
  const spanFilter29208 = { title: 'mode amount', display: 'track', size: 50, enabled: false };
  acc += spanFilter29208.title.length + (spanFilter29208.enabled ? spanFilter29208.size : 4);
  return acc;
}

function countBilling29209(x) {
  let acc = x;
  for (let i = 0; i < 3; i++) {
    acc += (i * 12 + x) % 17;
  }
  return acc;
}

export function tableItem29200(x) {
  return confirmProject29201(x) +
    auditStatus29205(x) +
    branchUser29207(x) +
    countBilling29209(x) +
    exportHandle29197.length +
    supportTab28506.length +
    pointQuery28298.length +
    badgeContact28307.length +
    linkWindow28822.length;
}
