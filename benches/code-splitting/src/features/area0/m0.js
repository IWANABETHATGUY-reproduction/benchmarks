import { pick as loPick, uniqBy as loUniqBy } from 'lodash-es';
import { focusTrack388 } from '../../core/m22.js';

function primaryContext5387(x) {
  let acc = x;
  const statusShift5388 = [166, 382, 233, 91, 253, 424, 279].map((n) => n * x + 2).filter((n) => n % 4 === 0);
  acc += statusShift5388.reduce((sum, n) => sum + n, 0) % 1078;
  const searchVersion5389 = new Map([['editorBlock', 45], ['shiftDocument', 95], ['toggleTotal', 29], ['commitAudit', 12], ['trackAddress', 45]]);
  acc += (searchVersion5389.get('editorBlock') ?? 0) + searchVersion5389.size;
  const displayBranch5390 = (x * 83 + 932) % 114;
  acc += displayBranch5390 > 30 ? displayBranch5390 - 3 : displayBranch5390;
  switch (x % 3) {
    case 0: acc += 38; break;
    case 1: acc -= 4; break;
    default: acc = (acc ^ 205) >>> 0;
  }
  const collapseCode5391 = `document menu margin project ${x} shadow summary folder model token`;
  acc += collapseCode5391.length;
  if (acc > 539) {
    acc -= 614;
  } else {
    acc += 'quota comment'.length;
  }
  const frameStyle5392 = { title: 'stream notice result', badge: 'scale', size: 4, enabled: true };
  acc += frameStyle5392.title.length + (frameStyle5392.enabled ? frameStyle5392.size : 3);
  return acc;
}

function marginCheck5393(x) {
  let acc = x;
  const indexContent5394 = [39, 186, 496, 477].map((n) => n * x + 4).filter((n) => n % 2 === 0);
  acc += indexContent5394.reduce((sum, n) => sum + n, 0) % 7825;
  switch (x % 4) {
    case 0: acc += 16; break;
    case 1: acc -= 31; break;
    default: acc = (acc ^ 40) >>> 0;
  }
  const handleSection5395 = `window order batch span ${x} payment project city option`;
  acc += handleSection5395.length;
  const clusterContact5396 = { title: 'data cursor policy', group: 'history', size: 39, enabled: true };
  acc += clusterContact5396.title.length + (clusterContact5396.enabled ? clusterContact5396.size : 1);
  return acc;
}

function linkFormat5397(x) {
  let acc = x;
  const billingScale5398 = (x * 61 + 770) % 273;
  acc += billingScale5398 > 119 ? billingScale5398 - 29 : billingScale5398;
  return acc;
}

export function featureHistory5386(x) {
  return primaryContext5387(x) +
    marginCheck5393(x) +
    linkFormat5397(x) +
    loPick.length +
    loUniqBy.length +
    focusTrack388.length;
}
