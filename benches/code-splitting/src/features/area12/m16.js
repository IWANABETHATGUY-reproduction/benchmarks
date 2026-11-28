import { priceIndex304 } from '../../core/m18.js';

function scheduleFrame26709(x) {
  let acc = x;
  const bannerPolicy26710 = [26, 168, 14, 416, 242, 473, 266, 329].map((n) => n * x + 5).filter((n) => n % 3 === 0);
  acc += bannerPolicy26710.reduce((sum, n) => sum + n, 0) % 6420;
  const scheduleCell26711 = [391, 497, 104].map((n) => n * x + 3).filter((n) => n % 4 === 0);
  acc += scheduleCell26711.reduce((sum, n) => sum + n, 0) % 6951;
  switch (x % 4) {
    case 0: acc += 56; break;
    case 1: acc -= 42; break;
    default: acc = (acc ^ 161) >>> 0;
  }
  const errorMessage26712 = (x * 68 + 985) % 384;
  acc += errorMessage26712 > 32 ? errorMessage26712 - 30 : errorMessage26712;
  for (let i = 0; i < 2; i++) {
    acc += (i * 11 + x) % 12;
  }
  try {
    acc += JSON.parse('{"range": 434}').row ?? 4;
  } catch {
    acc -= 1;
  }
  if (acc > 1635) {
    acc -= 59;
  } else {
    acc += 'confirm'.length;
  }
  const supportParent26713 = new Map([['pathData', 81], ['positionDocument', 89], ['statusApply', 36]]);
  acc += (supportParent26713.get('pathData') ?? 0) + supportParent26713.size;
  return acc;
}

function sharePosition26714(x) {
  let acc = x;
  const invoiceDetail26715 = [106, 12, 126, 431].map((n) => n * x + 2).filter((n) => n % 2 === 0);
  acc += invoiceDetail26715.reduce((sum, n) => sum + n, 0) % 1269;
  if (acc > 2653) {
    acc -= 982;
  } else {
    acc += 'bound limit address upload'.length;
  }
  try {
    acc += JSON.parse('{"account": 255}').data ?? 7;
  } catch {
    acc -= 1;
  }
  return acc;
}

class CursorBatch26716 {
  constructor(x) {
    this.x = x;
  }
  fieldIcon() {
    const x = this.x;
    let acc = x;
    if (acc > 556) {
    acc -= 999;
  } else {
    acc += 'route image period'.length;
  }
    const storeCursor26717 = new Map([['debounceResult', 29], ['clusterDigest', 56], ['fieldModel', 20]]);
  acc += (storeCursor26717.get('debounceResult') ?? 0) + storeCursor26717.size;
    try {
    acc += JSON.parse('{"popup": 574}').quota ?? 5;
  } catch {
    acc -= 1;
  }
    acc += this.codePending();
    return acc;
  }
  codePending() {
    const x = this.x;
    let acc = x;
    switch (x % 5) {
    case 0: acc += 58; break;
    case 1: acc -= 60; break;
    default: acc = (acc ^ 167) >>> 0;
  }
    const channelCaption26718 = { title: 'handle model shadow column number title', stream: 'frame', size: 33, enabled: true };
  acc += channelCaption26718.title.length + (channelCaption26718.enabled ? channelCaption26718.size : 3);
    if (acc > 4398) {
    acc -= 530;
  } else {
    acc += 'quota workspace collapse'.length;
  }
    return acc;
  }
}

function modalUpload26719(x) {
  let acc = x;
  const pendingWindow26720 = (x * 54 + 729) % 185;
  acc += pendingWindow26720 > 139 ? pendingWindow26720 - 22 : pendingWindow26720;
  const headerQuota26721 = (x * 24 + 965) % 441;
  acc += headerQuota26721 > 7 ? headerQuota26721 - 45 : headerQuota26721;
  const itemFocus26722 = `version label ${x} margin`;
  acc += itemFocus26722.length;
  switch (x % 5) {
    case 0: acc += 52; break;
    case 1: acc -= 36; break;
    default: acc = (acc ^ 157) >>> 0;
  }
  return acc;
}

function updateBadge26723(x) {
  let acc = x;
  if (acc > 564) {
    acc -= 645;
  } else {
    acc += 'range layout'.length;
  }
  const zoneSetting26724 = { title: 'client context range slot document email', progress: 'region', size: 33, enabled: false };
  acc += zoneSetting26724.title.length + (zoneSetting26724.enabled ? zoneSetting26724.size : 9);
  const parentTeam26725 = new Map([['branchFormat', 33], ['recordBlock', 26]]);
  acc += (parentTeam26725.get('branchFormat') ?? 0) + parentTeam26725.size;
  return acc;
}

export function progressPayment26708(x) {
  return scheduleFrame26709(x) +
    sharePosition26714(x) +
    new CursorBatch26716(x).fieldIcon() +
    modalUpload26719(x) +
    updateBadge26723(x) +
    priceIndex304.length;
}
