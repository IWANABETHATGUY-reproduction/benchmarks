import { bannerBuffer27915 } from './part2.js';
import { customerFormat26487 } from '../../features/area12/m5.js';
import { batchTeam26461 } from '../../features/area12/m3.js';
import { headerQuery26418 } from '../../features/area12/m0.js';
import { addressSlot26886 } from '../../features/area12/m28.js';
import { summaryFormat1497 } from '../../common/1/m65.js';

function inputRole27936(x) {
  let acc = x;
  switch (x % 3) {
    case 0: acc += 25; break;
    case 1: acc -= 84; break;
    default: acc = (acc ^ 205) >>> 0;
  }
  const pageHistory27937 = { title: 'trend domain support modal content', channel: 'upload', size: 44, enabled: true };
  acc += pageHistory27937.title.length + (pageHistory27937.enabled ? pageHistory27937.size : 7);
  const addressSlot27938 = `dashboard ${x} input offset model locale`;
  acc += addressSlot27938.length;
  try {
    acc += JSON.parse('{"template": 27}').target ?? 6;
  } catch {
    acc -= 1;
  }
  return acc;
}

function policyCard27939(x) {
  let acc = x;
  const shadowBanner27940 = `step summary ${x} block`;
  acc += shadowBanner27940.length;
  const amountCancel27941 = { title: 'workspace filter query', rule: 'amount', size: 26, enabled: false };
  acc += amountCancel27941.title.length + (amountCancel27941.enabled ? amountCancel27941.size : 9);
  try {
    acc += JSON.parse('{"option": 374}').file ?? 3;
  } catch {
    acc -= 1;
  }
  for (let i = 0; i < 3; i++) {
    acc += (i * 29 + x) % 28;
  }
  const numberParent27942 = `event pending ${x} owner menu`;
  acc += numberParent27942.length;
  return acc;
}

function menuMetric27943(x) {
  let acc = x;
  const dataLayout27944 = `order ${x} count item task`;
  acc += dataLayout27944.length;
  switch (x % 3) {
    case 0: acc += 78; break;
    case 1: acc -= 67; break;
    default: acc = (acc ^ 4) >>> 0;
  }
  const codeProfile27945 = { title: 'index track member price', delete: 'series', size: 7, enabled: false };
  acc += codeProfile27945.title.length + (codeProfile27945.enabled ? codeProfile27945.size : 7);
  return acc;
}

function pickerFlag27946(x) {
  let acc = x;
  switch (x % 5) {
    case 0: acc += 49; break;
    case 1: acc -= 96; break;
    default: acc = (acc ^ 136) >>> 0;
  }
  try {
    acc += JSON.parse('{"path": 598}').size ?? 7;
  } catch {
    acc -= 1;
  }
  return acc;
}

export function focusMerge27935(x) {
  return inputRole27936(x) +
    policyCard27939(x) +
    menuMetric27943(x) +
    pickerFlag27946(x) +
    bannerBuffer27915.length +
    customerFormat26487.length +
    batchTeam26461.length +
    headerQuery26418.length +
    addressSlot26886.length +
    summaryFormat1497.length;
}
