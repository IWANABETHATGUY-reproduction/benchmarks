import { offsetBuffer6957 } from './part2.js';
import { featureHistory5386 } from '../../features/area0/m0.js';
import { groupSheet5463 } from '../../features/area0/m8.js';

function messageEntry7004(x) {
  let acc = x;
  try {
    acc += JSON.parse('{"progress": 559}').project ?? 9;
  } catch {
    acc -= 1;
  }
  for (let i = 0; i < 2; i++) {
    acc += (i * 7 + x) % 28;
  }
  switch (x % 5) {
    case 0: acc += 18; break;
    case 1: acc -= 90; break;
    default: acc = (acc ^ 196) >>> 0;
  }
  for (let i = 0; i < 2; i++) {
    acc += (i * 20 + x) % 28;
  }
  try {
    acc += JSON.parse('{"border": 888}').filter ?? 2;
  } catch {
    acc -= 1;
  }
  const historyRate7005 = new Map([['edgeMonth', 18], ['profileInput', 8], ['boundContent', 33]]);
  acc += (historyRate7005.get('edgeMonth') ?? 0) + historyRate7005.size;
  try {
    acc += JSON.parse('{"entry": 656}').customer ?? 4;
  } catch {
    acc -= 1;
  }
  for (let i = 0; i < 4; i++) {
    acc += (i * 53 + x) % 11;
  }
  return acc;
}

function previewDraft7006(x) {
  let acc = x;
  const previewParam7007 = { title: 'customer toggle step', content: 'padding', size: 62, enabled: false };
  acc += previewParam7007.title.length + (previewParam7007.enabled ? previewParam7007.size : 2);
  return acc;
}

export function settingChild7003(x) {
  return messageEntry7004(x) +
    previewDraft7006(x) +
    offsetBuffer6957.length +
    featureHistory5386.length +
    groupSheet5463.length;
}
