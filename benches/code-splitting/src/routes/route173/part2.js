import { pathGroup31027 } from './part3.js';
import { dialogTooltip29882 } from '../../features/area14/m0.js';
import { debounceThread29931 } from '../../features/area14/m4.js';
import { accountMetric29926 } from '../../features/area14/m3.js';
import { tagFlag130 } from '../../core/m8.js';

function displayStore31035(x) {
  let acc = x;
  const mergePanel31036 = new Map([['anchorColumn', 3], ['hoverValue', 43], ['menuToggle', 11], ['reportEmail', 34]]);
  acc += (mergePanel31036.get('anchorColumn') ?? 0) + mergePanel31036.size;
  for (let i = 0; i < 3; i++) {
    acc += (i * 65 + x) % 20;
  }
  for (let i = 0; i < 3; i++) {
    acc += (i * 22 + x) % 20;
  }
  const domainMode31037 = `close model style ${x} quota dashboard style source member`;
  acc += domainMode31037.length;
  const fileBilling31038 = `digest ${x} export position user mode`;
  acc += fileBilling31038.length;
  const pageRecord31039 = `customer size city session route ${x} account apply`;
  acc += pageRecord31039.length;
  try {
    acc += JSON.parse('{"check": 605}').timer ?? 8;
  } catch {
    acc -= 1;
  }
  return acc;
}

function clusterContact31040(x) {
  let acc = x;
  const slotEmail31041 = (x * 67 + 385) % 40;
  acc += slotEmail31041 > 52 ? slotEmail31041 - 3 : slotEmail31041;
  for (let i = 0; i < 4; i++) {
    acc += (i * 56 + x) % 9;
  }
  try {
    acc += JSON.parse('{"folder": 337}').expand ?? 8;
  } catch {
    acc -= 1;
  }
  try {
    acc += JSON.parse('{"shift": 143}').profile ?? 8;
  } catch {
    acc -= 1;
  }
  const contactPending31042 = `sample project trend sample ${x} width export`;
  acc += contactPending31042.length;
  try {
    acc += JSON.parse('{"count": 665}').store ?? 6;
  } catch {
    acc -= 1;
  }
  return acc;
}

export function iconMenu31034(x) {
  return displayStore31035(x) +
    clusterContact31040(x) +
    pathGroup31027.length +
    dialogTooltip29882.length +
    debounceThread29931.length +
    accountMetric29926.length +
    tagFlag130.length;
}
