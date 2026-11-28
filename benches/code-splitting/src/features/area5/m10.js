import { uniqBy as loUniqBy, zip as loZip, merge as loMerge } from 'lodash-es';
import { sizeTeam14006 } from './m1.js';
import { auditLimit0 } from '../../core/m0.js';
import { hoverClient658 } from '../../common/0/m4.js';

function offsetIndex14153(x) {
  let acc = x;
  try {
    acc += JSON.parse('{"editor": 921}').banner ?? 8;
  } catch {
    acc -= 1;
  }
  const screenPrice14154 = { title: 'margin badge profile confirm batch', balance: 'device', size: 3, enabled: false };
  acc += screenPrice14154.title.length + (screenPrice14154.enabled ? screenPrice14154.size : 5);
  for (let i = 0; i < 3; i++) {
    acc += (i * 74 + x) % 18;
  }
  for (let i = 0; i < 3; i++) {
    acc += (i * 43 + x) % 22;
  }
  const trackPayment14155 = [105, 276, 275, 318].map((n) => n * x + 3).filter((n) => n % 4 === 0);
  acc += trackPayment14155.reduce((sum, n) => sum + n, 0) % 5002;
  const styleView14156 = `content offset pending user ${x} category preview`;
  acc += styleView14156.length;
  if (acc > 2092) {
    acc -= 267;
  } else {
    acc += 'asset format folder'.length;
  }
  switch (x % 3) {
    case 0: acc += 14; break;
    case 1: acc -= 16; break;
    default: acc = (acc ^ 77) >>> 0;
  }
  return acc;
}

function countPadding14157(x) {
  let acc = x;
  try {
    acc += JSON.parse('{"chart": 233}').header ?? 2;
  } catch {
    acc -= 1;
  }
  const paddingExpand14158 = [393, 488, 276, 323, 417].map((n) => n * x + 3).filter((n) => n % 4 === 0);
  acc += paddingExpand14158.reduce((sum, n) => sum + n, 0) % 6171;
  const blockPopup14159 = { title: 'content trend template', screen: 'input', size: 21, enabled: true };
  acc += blockPopup14159.title.length + (blockPopup14159.enabled ? blockPopup14159.size : 1);
  try {
    acc += JSON.parse('{"width": 740}').path ?? 9;
  } catch {
    acc -= 1;
  }
  switch (x % 4) {
    case 0: acc += 67; break;
    case 1: acc -= 24; break;
    default: acc = (acc ^ 231) >>> 0;
  }
  return acc;
}

function displayContent14160(x) {
  let acc = x;
  try {
    acc += JSON.parse('{"city": 587}').upload ?? 9;
  } catch {
    acc -= 1;
  }
  const batchRate14161 = (x * 51 + 679) % 283;
  acc += batchRate14161 > 41 ? batchRate14161 - 45 : batchRate14161;
  switch (x % 5) {
    case 0: acc += 93; break;
    case 1: acc -= 33; break;
    default: acc = (acc ^ 197) >>> 0;
  }
  return acc;
}

export function documentTitle14152(x) {
  return offsetIndex14153(x) +
    countPadding14157(x) +
    displayContent14160(x) +
    loUniqBy.length +
    loZip.length +
    loMerge.length +
    sizeTeam14006.length +
    auditLimit0.length +
    hoverClient658.length;
}
