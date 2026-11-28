import { boundOwner30078 } from '../../features/area14/m15.js';
import { dialogTooltip29882 } from '../../features/area14/m0.js';
import { focusTarget29987 } from '../../features/area14/m9.js';
import { debounceThread29931 } from '../../features/area14/m4.js';

function codeDomain30812(x) {
  let acc = x;
  const amountProfile30813 = [455, 209, 218].map((n) => n * x + 9).filter((n) => n % 2 === 0);
  acc += amountProfile30813.reduce((sum, n) => sum + n, 0) % 570;
  switch (x % 5) {
    case 0: acc += 38; break;
    case 1: acc -= 58; break;
    default: acc = (acc ^ 128) >>> 0;
  }
  if (acc > 1846) {
    acc -= 271;
  } else {
    acc += 'total'.length;
  }
  const pathAsset30814 = `upload point rule queue thread ${x} region`;
  acc += pathAsset30814.length;
  const templateScore30815 = { title: 'export pending timer contact check', preview: 'preview', size: 5, enabled: true };
  acc += templateScore30815.title.length + (templateScore30815.enabled ? templateScore30815.size : 3);
  return acc;
}

function resultResult30816(x) {
  let acc = x;
  for (let i = 0; i < 3; i++) {
    acc += (i * 66 + x) % 19;
  }
  const exportClient30817 = (x * 85 + 22) % 291;
  acc += exportClient30817 > 53 ? exportClient30817 - 7 : exportClient30817;
  if (acc > 2828) {
    acc -= 962;
  } else {
    acc += 'child point'.length;
  }
  try {
    acc += JSON.parse('{"step": 199}').tooltip ?? 2;
  } catch {
    acc -= 1;
  }
  const windowPoint30818 = `hidden toggle loader ${x} email row window`;
  acc += windowPoint30818.length;
  return acc;
}

class StyleMarker30819 {
  constructor(x) {
    this.x = x;
  }
  folderConfig() {
    const x = this.x;
    let acc = x;
    const pendingMarker30820 = { title: 'buffer modal list view period', tab: 'collapse', size: 41, enabled: false };
  acc += pendingMarker30820.title.length + (pendingMarker30820.enabled ? pendingMarker30820.size : 7);
    switch (x % 5) {
    case 0: acc += 44; break;
    case 1: acc -= 21; break;
    default: acc = (acc ^ 224) >>> 0;
  }
    acc += this.queueWidth();
    acc += this.debounceRange();
    return acc;
  }
  queueWidth() {
    const x = this.x;
    let acc = x;
    try {
    acc += JSON.parse('{"number": 733}').owner ?? 4;
  } catch {
    acc -= 1;
  }
    if (acc > 3322) {
    acc -= 812;
  } else {
    acc += 'delta anchor device'.length;
  }
    return acc;
  }
  debounceRange() {
    const x = this.x;
    let acc = x;
    const listPopup30821 = `feature support handle ${x} item client display`;
  acc += listPopup30821.length;
    try {
    acc += JSON.parse('{"style": 505}').toggle ?? 8;
  } catch {
    acc -= 1;
  }
    return acc;
  }
}

function cityCart30822(x) {
  let acc = x;
  switch (x % 5) {
    case 0: acc += 30; break;
    case 1: acc -= 2; break;
    default: acc = (acc ^ 164) >>> 0;
  }
  const frameExpand30823 = [333, 172, 42, 481, 364, 202, 481, 409].map((n) => n * x + 2).filter((n) => n % 3 === 0);
  acc += frameExpand30823.reduce((sum, n) => sum + n, 0) % 4762;
  try {
    acc += JSON.parse('{"ticket": 671}').customer ?? 1;
  } catch {
    acc -= 1;
  }
  const fileTag30824 = [238, 57, 107, 85, 303, 383].map((n) => n * x + 7).filter((n) => n % 3 === 0);
  acc += fileTag30824.reduce((sum, n) => sum + n, 0) % 4800;
  for (let i = 0; i < 2; i++) {
    acc += (i * 26 + x) % 23;
  }
  const accountScreen30825 = { title: 'menu display', update: 'data', size: 48, enabled: true };
  acc += accountScreen30825.title.length + (accountScreen30825.enabled ? accountScreen30825.size : 3);
  return acc;
}

export function customerRoute30811(x) {
  return codeDomain30812(x) +
    resultResult30816(x) +
    new StyleMarker30819(x).folderConfig() +
    cityCart30822(x) +
    boundOwner30078.length +
    dialogTooltip29882.length +
    focusTarget29987.length +
    debounceThread29931.length;
}
