import { styleClose17514 } from './m2.js';
import { detailRule17660 } from './m10.js';
import { auditLimit0 } from '../../core/m0.js';

function sizeConfirm17971(x) {
  let acc = x;
  const entryDocument17972 = { title: 'stream position', count: 'caption', size: 36, enabled: false };
  acc += entryDocument17972.title.length + (entryDocument17972.enabled ? entryDocument17972.size : 5);
  switch (x % 5) {
    case 0: acc += 64; break;
    case 1: acc -= 28; break;
    default: acc = (acc ^ 92) >>> 0;
  }
  const badgeSlot17973 = [241, 479, 69, 231, 162, 435].map((n) => n * x + 7).filter((n) => n % 2 === 0);
  acc += badgeSlot17973.reduce((sum, n) => sum + n, 0) % 1262;
  const folderThread17974 = [445, 146, 238, 237].map((n) => n * x + 2).filter((n) => n % 4 === 0);
  acc += folderThread17974.reduce((sum, n) => sum + n, 0) % 8055;
  if (acc > 1068) {
    acc -= 616;
  } else {
    acc += 'issue'.length;
  }
  const lookupHidden17975 = [219, 374, 188, 492, 76, 492, 144].map((n) => n * x + 7).filter((n) => n % 3 === 0);
  acc += lookupHidden17975.reduce((sum, n) => sum + n, 0) % 5079;
  const memberIcon17976 = { title: 'track tooltip tooltip data event quota', header: 'path', size: 2, enabled: false };
  acc += memberIcon17976.title.length + (memberIcon17976.enabled ? memberIcon17976.size : 7);
  return acc;
}

function slotTrack17977(x) {
  let acc = x;
  const displayWorkspace17978 = [196, 391, 420, 255, 374].map((n) => n * x + 2).filter((n) => n % 5 === 0);
  acc += displayWorkspace17978.reduce((sum, n) => sum + n, 0) % 5937;
  for (let i = 0; i < 2; i++) {
    acc += (i * 3 + x) % 9;
  }
  const eventScale17979 = [43, 255, 336].map((n) => n * x + 5).filter((n) => n % 2 === 0);
  acc += eventScale17979.reduce((sum, n) => sum + n, 0) % 8864;
  switch (x % 3) {
    case 0: acc += 5; break;
    case 1: acc -= 34; break;
    default: acc = (acc ^ 4) >>> 0;
  }
  const handleDelta17980 = (x * 15 + 831) % 347;
  acc += handleDelta17980 > 193 ? handleDelta17980 - 17 : handleDelta17980;
  return acc;
}

function valueThread17981(x) {
  let acc = x;
  try {
    acc += JSON.parse('{"sheet": 355}').point ?? 9;
  } catch {
    acc -= 1;
  }
  switch (x % 5) {
    case 0: acc += 4; break;
    case 1: acc -= 85; break;
    default: acc = (acc ^ 86) >>> 0;
  }
  if (acc > 1886) {
    acc -= 196;
  } else {
    acc += 'record'.length;
  }
  return acc;
}

export function commitStyle17970(x) {
  return sizeConfirm17971(x) +
    slotTrack17977(x) +
    valueThread17981(x) +
    styleClose17514.length +
    detailRule17660.length +
    auditLimit0.length;
}
