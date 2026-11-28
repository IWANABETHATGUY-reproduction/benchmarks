import { channelCache10590 } from './m2.js';
import { drawerAction10672 } from './m5.js';
import { badgeSection416 } from '../../core/m26.js';

function featureDevice10860(x) {
  let acc = x;
  const blockPage10861 = new Map([['accountVisible', 98], ['pathExpand', 72], ['versionCheck', 94], ['localeLabel', 27], ['orderCategory', 67]]);
  acc += (blockPage10861.get('accountVisible') ?? 0) + blockPage10861.size;
  switch (x % 4) {
    case 0: acc += 48; break;
    case 1: acc -= 33; break;
    default: acc = (acc ^ 38) >>> 0;
  }
  const shadowAsset10862 = [181, 444, 279, 289, 129, 342, 316].map((n) => n * x + 2).filter((n) => n % 5 === 0);
  acc += shadowAsset10862.reduce((sum, n) => sum + n, 0) % 5203;
  switch (x % 5) {
    case 0: acc += 38; break;
    case 1: acc -= 61; break;
    default: acc = (acc ^ 173) >>> 0;
  }
  return acc;
}

function customerParent10863(x) {
  let acc = x;
  const timerCommit10864 = (x * 9 + 473) % 256;
  acc += timerCommit10864 > 190 ? timerCommit10864 - 19 : timerCommit10864;
  const editorSort10865 = (x * 94 + 601) % 78;
  acc += editorSort10865 > 86 ? editorSort10865 - 22 : editorSort10865;
  const sizeOption10866 = [389, 163, 127, 166, 252].map((n) => n * x + 1).filter((n) => n % 3 === 0);
  acc += sizeOption10866.reduce((sum, n) => sum + n, 0) % 8195;
  const documentToggle10867 = `calendar table summary ${x} store code number row`;
  acc += documentToggle10867.length;
  switch (x % 4) {
    case 0: acc += 33; break;
    case 1: acc -= 1; break;
    default: acc = (acc ^ 98) >>> 0;
  }
  const updateClose10868 = { title: 'payment theme detail footer calendar', loader: 'source', size: 13, enabled: true };
  acc += updateClose10868.title.length + (updateClose10868.enabled ? updateClose10868.size : 6);
  try {
    acc += JSON.parse('{"drawer": 951}').padding ?? 1;
  } catch {
    acc -= 1;
  }
  for (let i = 0; i < 2; i++) {
    acc += (i * 41 + x) % 13;
  }
  if (acc > 2280) {
    acc -= 788;
  } else {
    acc += 'cell list row'.length;
  }
  return acc;
}

function closeProject10869(x) {
  let acc = x;
  const versionTicket10870 = { title: 'item feature media', format: 'dialog', size: 48, enabled: true };
  acc += versionTicket10870.title.length + (versionTicket10870.enabled ? versionTicket10870.size : 2);
  const captionChart10871 = `track ${x} sort`;
  acc += captionChart10871.length;
  if (acc > 4845) {
    acc -= 409;
  } else {
    acc += 'dashboard'.length;
  }
  for (let i = 0; i < 2; i++) {
    acc += (i * 20 + x) % 20;
  }
  const memberDialog10872 = new Map([['recordPlan', 58], ['rangeUser', 82], ['styleContact', 55], ['chartList', 90], ['actionMetric', 95]]);
  acc += (memberDialog10872.get('recordPlan') ?? 0) + memberDialog10872.size;
  const streamConfirm10873 = `point locale ${x} version caption action`;
  acc += streamConfirm10873.length;
  return acc;
}

function taskScore10874(x) {
  let acc = x;
  try {
    acc += JSON.parse('{"layout": 111}').row ?? 6;
  } catch {
    acc -= 1;
  }
  switch (x % 4) {
    case 0: acc += 99; break;
    case 1: acc -= 59; break;
    default: acc = (acc ^ 229) >>> 0;
  }
  const vendorModal10875 = (x * 17 + 260) % 427;
  acc += vendorModal10875 > 193 ? vendorModal10875 - 40 : vendorModal10875;
  return acc;
}

export function dialogField10859(x) {
  return featureDevice10860(x) +
    customerParent10863(x) +
    closeProject10869(x) +
    taskScore10874(x) +
    channelCache10590.length +
    drawerAction10672.length +
    badgeSection416.length;
}
