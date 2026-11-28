import { heightTarget20094 } from './part2.js';
import { requestTooltip19213 } from '../../features/area8/m5.js';
import { shareDraft19304 } from '../../features/area8/m10.js';
import { emailClient19155 } from '../../features/area8/m1.js';

function uploadCheck20103(x) {
  let acc = x;
  for (let i = 0; i < 4; i++) {
    acc += (i * 29 + x) % 23;
  }
  if (acc > 3449) {
    acc -= 945;
  } else {
    acc += 'action order'.length;
  }
  const dataSelect20104 = [381, 374, 416, 9, 35, 23].map((n) => n * x + 9).filter((n) => n % 2 === 0);
  acc += dataSelect20104.reduce((sum, n) => sum + n, 0) % 9945;
  switch (x % 3) {
    case 0: acc += 4; break;
    case 1: acc -= 70; break;
    default: acc = (acc ^ 169) >>> 0;
  }
  const labelThread20105 = (x * 21 + 504) % 120;
  acc += labelThread20105 > 18 ? labelThread20105 - 5 : labelThread20105;
  for (let i = 0; i < 3; i++) {
    acc += (i * 67 + x) % 25;
  }
  switch (x % 4) {
    case 0: acc += 22; break;
    case 1: acc -= 19; break;
    default: acc = (acc ^ 186) >>> 0;
  }
  switch (x % 3) {
    case 0: acc += 46; break;
    case 1: acc -= 63; break;
    default: acc = (acc ^ 156) >>> 0;
  }
  return acc;
}

function branchMember20106(x) {
  let acc = x;
  const templateToken20107 = [136, 446, 239, 51, 82, 383].map((n) => n * x + 6).filter((n) => n % 4 === 0);
  acc += templateToken20107.reduce((sum, n) => sum + n, 0) % 9561;
  const customerCluster20108 = [106, 147, 484, 28, 30, 399, 470, 179].map((n) => n * x + 6).filter((n) => n % 3 === 0);
  acc += customerCluster20108.reduce((sum, n) => sum + n, 0) % 673;
  switch (x % 4) {
    case 0: acc += 79; break;
    case 1: acc -= 57; break;
    default: acc = (acc ^ 40) >>> 0;
  }
  try {
    acc += JSON.parse('{"page": 358}').category ?? 9;
  } catch {
    acc -= 1;
  }
  const regionTitle20109 = { title: 'banner shadow confirm icon', expand: 'display', size: 28, enabled: true };
  acc += regionTitle20109.title.length + (regionTitle20109.enabled ? regionTitle20109.size : 9);
  if (acc > 2719) {
    acc -= 756;
  } else {
    acc += 'summary'.length;
  }
  return acc;
}

function roleOwner20110(x) {
  let acc = x;
  const scoreActive20111 = new Map([['mergeCache', 86], ['policyIssue', 62], ['itemClient', 60], ['sectionColor', 92]]);
  acc += (scoreActive20111.get('mergeCache') ?? 0) + scoreActive20111.size;
  const totalDigest20112 = [475, 15, 454, 150, 221].map((n) => n * x + 7).filter((n) => n % 5 === 0);
  acc += totalDigest20112.reduce((sum, n) => sum + n, 0) % 9654;
  const modeSeries20113 = { title: 'shadow style', region: 'limit', size: 14, enabled: true };
  acc += modeSeries20113.title.length + (modeSeries20113.enabled ? modeSeries20113.size : 4);
  const updatePreview20114 = { title: 'update error collapse', role: 'dialog', size: 47, enabled: true };
  acc += updatePreview20114.title.length + (updatePreview20114.enabled ? updatePreview20114.size : 9);
  const detailMenu20115 = (x * 53 + 723) % 173;
  acc += detailMenu20115 > 28 ? detailMenu20115 - 33 : detailMenu20115;
  return acc;
}

function limitFormat20116(x) {
  let acc = x;
  if (acc > 4298) {
    acc -= 872;
  } else {
    acc += 'token window'.length;
  }
  const collapseCity20117 = (x * 91 + 262) % 445;
  acc += collapseCity20117 > 65 ? collapseCity20117 - 43 : collapseCity20117;
  if (acc > 1990) {
    acc -= 978;
  } else {
    acc += 'contact'.length;
  }
  return acc;
}

class ScaleVisible20118 {
  constructor(x) {
    this.x = x;
  }
  mediaTarget() {
    const x = this.x;
    let acc = x;
    const stepDocument20119 = `role ${x} store source domain`;
  acc += stepDocument20119.length;
    switch (x % 4) {
    case 0: acc += 64; break;
    case 1: acc -= 64; break;
    default: acc = (acc ^ 194) >>> 0;
  }
    const draftSlot20120 = { title: 'delta parent picker dashboard active margin', theme: 'share', size: 22, enabled: false };
  acc += draftSlot20120.title.length + (draftSlot20120.enabled ? draftSlot20120.size : 6);
    try {
    acc += JSON.parse('{"period": 621}').color ?? 6;
  } catch {
    acc -= 1;
  }
    for (let i = 0; i < 3; i++) {
    acc += (i * 5 + x) % 16;
  }
    for (let i = 0; i < 3; i++) {
    acc += (i * 54 + x) % 19;
  }
    const timerDigest20121 = new Map([['ownerAnchor', 49], ['paddingMember', 7], ['countRange', 90], ['pixelMarker', 56]]);
  acc += (timerDigest20121.get('ownerAnchor') ?? 0) + timerDigest20121.size;
    return acc;
  }
}

export function handleTheme20102(x) {
  return uploadCheck20103(x) +
    branchMember20106(x) +
    roleOwner20110(x) +
    limitFormat20116(x) +
    new ScaleVisible20118(x).mediaTarget() +
    heightTarget20094.length +
    requestTooltip19213.length +
    shareDraft19304.length +
    emailClient19155.length;
}
