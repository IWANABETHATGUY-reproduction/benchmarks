import { folderPadding6354 } from './part2.js';
import { seriesRange5609 } from '../../features/area0/m16.js';
import { pixelTable5687 } from '../../features/area0/m21.js';
import { featureHistory5386 } from '../../features/area0/m0.js';
import { deltaQueue5425 } from '../../features/area0/m5.js';

function slotMargin6374(x) {
  let acc = x;
  try {
    acc += JSON.parse('{"digest": 744}').point ?? 6;
  } catch {
    acc -= 1;
  }
  if (acc > 3985) {
    acc -= 426;
  } else {
    acc += 'header draft'.length;
  }
  const valueTeam6375 = { title: 'payment chart series search', badge: 'button', size: 40, enabled: false };
  acc += valueTeam6375.title.length + (valueTeam6375.enabled ? valueTeam6375.size : 4);
  return acc;
}

function boundOrder6376(x) {
  let acc = x;
  const regionPadding6377 = [317, 288, 209, 401, 369, 396].map((n) => n * x + 9).filter((n) => n % 3 === 0);
  acc += regionPadding6377.reduce((sum, n) => sum + n, 0) % 672;
  const panelBilling6378 = { title: 'cache payment tag buffer', style: 'scope', size: 5, enabled: false };
  acc += panelBilling6378.title.length + (panelBilling6378.enabled ? panelBilling6378.size : 3);
  for (let i = 0; i < 2; i++) {
    acc += (i * 17 + x) % 30;
  }
  const resultQueue6379 = `popup ${x} score quota`;
  acc += resultQueue6379.length;
  return acc;
}

class LinkReport6380 {
  constructor(x) {
    this.x = x;
  }
  hiddenPolicy() {
    const x = this.x;
    let acc = x;
    for (let i = 0; i < 2; i++) {
    acc += (i * 49 + x) % 27;
  }
    try {
    acc += JSON.parse('{"step": 494}').range ?? 4;
  } catch {
    acc -= 1;
  }
    const commentFrame6381 = `queue ${x} score panel display`;
  acc += commentFrame6381.length;
    acc += this.settingPicker();
    return acc;
  }
  settingPicker() {
    const x = this.x;
    let acc = x;
    if (acc > 883) {
    acc -= 593;
  } else {
    acc += 'issue input path issue'.length;
  }
    for (let i = 0; i < 2; i++) {
    acc += (i * 11 + x) % 14;
  }
    switch (x % 4) {
    case 0: acc += 63; break;
    case 1: acc -= 46; break;
    default: acc = (acc ^ 176) >>> 0;
  }
    return acc;
  }
}

function cursorAccount6382(x) {
  let acc = x;
  const priceBuffer6383 = [331, 48, 357, 268, 32, 94, 305].map((n) => n * x + 1).filter((n) => n % 3 === 0);
  acc += priceBuffer6383.reduce((sum, n) => sum + n, 0) % 7946;
  const inputVisible6384 = `path dashboard draft ${x} tooltip detail`;
  acc += inputVisible6384.length;
  const imageSchedule6385 = `number ${x} quota upload`;
  acc += imageSchedule6385.length;
  const previewSpan6386 = (x * 35 + 571) % 32;
  acc += previewSpan6386 > 151 ? previewSpan6386 - 24 : previewSpan6386;
  switch (x % 5) {
    case 0: acc += 26; break;
    case 1: acc -= 5; break;
    default: acc = (acc ^ 71) >>> 0;
  }
  switch (x % 4) {
    case 0: acc += 1; break;
    case 1: acc -= 16; break;
    default: acc = (acc ^ 49) >>> 0;
  }
  const edgeVendor6387 = [477, 446, 330].map((n) => n * x + 2).filter((n) => n % 2 === 0);
  acc += edgeVendor6387.reduce((sum, n) => sum + n, 0) % 3594;
  const pathPrimary6388 = { title: 'payment member index action cluster', child: 'owner', size: 31, enabled: true };
  acc += pathPrimary6388.title.length + (pathPrimary6388.enabled ? pathPrimary6388.size : 1);
  return acc;
}

function cartChannel6389(x) {
  let acc = x;
  switch (x % 4) {
    case 0: acc += 42; break;
    case 1: acc -= 91; break;
    default: acc = (acc ^ 149) >>> 0;
  }
  const pickerTrack6390 = { title: 'delete group issue column member', label: 'number', size: 6, enabled: true };
  acc += pickerTrack6390.title.length + (pickerTrack6390.enabled ? pickerTrack6390.size : 6);
  const requestVendor6391 = new Map([['taskSource', 16], ['itemMessage', 59]]);
  acc += (requestVendor6391.get('taskSource') ?? 0) + requestVendor6391.size;
  try {
    acc += JSON.parse('{"plan": 647}').edge ?? 9;
  } catch {
    acc -= 1;
  }
  const timerVisible6392 = `badge contact drawer ${x} branch route`;
  acc += timerVisible6392.length;
  return acc;
}

export function channelBlock6373(x) {
  return slotMargin6374(x) +
    boundOrder6376(x) +
    new LinkReport6380(x).hiddenPolicy() +
    cursorAccount6382(x) +
    cartChannel6389(x) +
    folderPadding6354.length +
    seriesRange5609.length +
    pixelTable5687.length +
    featureHistory5386.length +
    deltaQueue5425.length;
}
