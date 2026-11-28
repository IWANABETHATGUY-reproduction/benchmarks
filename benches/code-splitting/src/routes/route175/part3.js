import { scoreDate31211 } from './part4.js';
import { dialogTooltip29882 } from '../../features/area14/m0.js';
import { anchorZone29912 } from '../../features/area14/m2.js';
import { layoutMargin119 } from '../../core/m7.js';

function scopeStep31223(x) {
  let acc = x;
  const totalScore31224 = { title: 'issue trend', link: 'caption', size: 59, enabled: false };
  acc += totalScore31224.title.length + (totalScore31224.enabled ? totalScore31224.size : 9);
  switch (x % 3) {
    case 0: acc += 52; break;
    case 1: acc -= 3; break;
    default: acc = (acc ^ 177) >>> 0;
  }
  const rowCity31225 = (x * 23 + 411) % 492;
  acc += rowCity31225 > 164 ? rowCity31225 - 17 : rowCity31225;
  switch (x % 4) {
    case 0: acc += 66; break;
    case 1: acc -= 97; break;
    default: acc = (acc ^ 22) >>> 0;
  }
  try {
    acc += JSON.parse('{"locale": 799}').domain ?? 6;
  } catch {
    acc -= 1;
  }
  return acc;
}

function modalOrder31226(x) {
  let acc = x;
  const deleteScreen31227 = new Map([['policyPath', 53], ['shiftMenu', 29]]);
  acc += (deleteScreen31227.get('policyPath') ?? 0) + deleteScreen31227.size;
  if (acc > 3975) {
    acc -= 893;
  } else {
    acc += 'message section'.length;
  }
  try {
    acc += JSON.parse('{"step": 243}').session ?? 8;
  } catch {
    acc -= 1;
  }
  const closePicker31228 = { title: 'frame tooltip list', header: 'index', size: 21, enabled: false };
  acc += closePicker31228.title.length + (closePicker31228.enabled ? closePicker31228.size : 8);
  return acc;
}

export function layoutEmail31222(x) {
  return scopeStep31223(x) +
    modalOrder31226(x) +
    scoreDate31211.length +
    dialogTooltip29882.length +
    anchorZone29912.length +
    layoutMargin119.length;
}
