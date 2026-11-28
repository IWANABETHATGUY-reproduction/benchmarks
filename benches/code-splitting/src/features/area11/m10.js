import { noticeUpdate24639 } from './m1.js';
import { taskQuota24627 } from './m0.js';
import { sizeCell8 } from '../../core/m1.js';

function versionPrice24809(x) {
  let acc = x;
  const fieldParam24810 = [114, 317, 118, 356, 437, 343, 328].map((n) => n * x + 6).filter((n) => n % 4 === 0);
  acc += fieldParam24810.reduce((sum, n) => sum + n, 0) % 2503;
  try {
    acc += JSON.parse('{"share": 913}').thread ?? 3;
  } catch {
    acc -= 1;
  }
  for (let i = 0; i < 3; i++) {
    acc += (i * 60 + x) % 18;
  }
  return acc;
}

function collapseSample24811(x) {
  let acc = x;
  switch (x % 4) {
    case 0: acc += 79; break;
    case 1: acc -= 7; break;
    default: acc = (acc ^ 105) >>> 0;
  }
  for (let i = 0; i < 3; i++) {
    acc += (i * 69 + x) % 10;
  }
  const bannerStyle24812 = [408, 486, 387, 336, 344, 242, 468].map((n) => n * x + 2).filter((n) => n % 3 === 0);
  acc += bannerStyle24812.reduce((sum, n) => sum + n, 0) % 1263;
  const buttonInput24813 = (x * 78 + 674) % 231;
  acc += buttonInput24813 > 31 ? buttonInput24813 - 32 : buttonInput24813;
  for (let i = 0; i < 3; i++) {
    acc += (i * 75 + x) % 20;
  }
  const rateTooltip24814 = { title: 'history commit billing search padding', select: 'marker', size: 43, enabled: true };
  acc += rateTooltip24814.title.length + (rateTooltip24814.enabled ? rateTooltip24814.size : 1);
  for (let i = 0; i < 2; i++) {
    acc += (i * 59 + x) % 7;
  }
  const paramCart24815 = [414, 148, 128, 312, 21, 202].map((n) => n * x + 3).filter((n) => n % 4 === 0);
  acc += paramCart24815.reduce((sum, n) => sum + n, 0) % 1911;
  const memberEntry24816 = (x * 57 + 441) % 29;
  acc += memberEntry24816 > 86 ? memberEntry24816 - 3 : memberEntry24816;
  return acc;
}

function noticeToggle24817(x) {
  let acc = x;
  const panelTimer24818 = `digest ${x} balance buffer category option frame`;
  acc += panelTimer24818.length;
  switch (x % 3) {
    case 0: acc += 7; break;
    case 1: acc -= 85; break;
    default: acc = (acc ^ 29) >>> 0;
  }
  const accountRoute24819 = (x * 85 + 948) % 429;
  acc += accountRoute24819 > 71 ? accountRoute24819 - 30 : accountRoute24819;
  if (acc > 869) {
    acc -= 544;
  } else {
    acc += 'document modal'.length;
  }
  return acc;
}

function itemBound24820(x) {
  let acc = x;
  for (let i = 0; i < 3; i++) {
    acc += (i * 25 + x) % 29;
  }
  const roleCluster24821 = `delta focus step link ${x} picker folder tag comment`;
  acc += roleCluster24821.length;
  const versionEvent24822 = (x * 6 + 509) % 456;
  acc += versionEvent24822 > 77 ? versionEvent24822 - 46 : versionEvent24822;
  if (acc > 4444) {
    acc -= 237;
  } else {
    acc += 'color padding record dialog'.length;
  }
  const planFilter24823 = { title: 'label entry apply customer', balance: 'setting', size: 55, enabled: true };
  acc += planFilter24823.title.length + (planFilter24823.enabled ? planFilter24823.size : 2);
  for (let i = 0; i < 2; i++) {
    acc += (i * 42 + x) % 23;
  }
  return acc;
}

export function folderQuery24808(x) {
  return versionPrice24809(x) +
    collapseSample24811(x) +
    noticeToggle24817(x) +
    itemBound24820(x) +
    noticeUpdate24639.length +
    taskQuota24627.length +
    sizeCell8.length;
}
