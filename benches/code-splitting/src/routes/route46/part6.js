import { periodLimit12153 } from './part7.js';
import { listVisible10800 } from '../../features/area3/m13.js';
import { confirmBatch10578 } from '../../features/area3/m0.js';
import { hoverClient658 } from '../../common/0/m4.js';

function paramSort12181(x) {
  let acc = x;
  const offsetSupport12182 = `score tooltip mode collapse field ${x} view buffer display delete value`;
  acc += offsetSupport12182.length;
  switch (x % 3) {
    case 0: acc += 17; break;
    case 1: acc -= 20; break;
    default: acc = (acc ^ 51) >>> 0;
  }
  const datePath12183 = [262, 324, 241, 199, 227].map((n) => n * x + 4).filter((n) => n % 4 === 0);
  acc += datePath12183.reduce((sum, n) => sum + n, 0) % 8604;
  const projectTooltip12184 = `menu ${x} sample`;
  acc += projectTooltip12184.length;
  const marginContact12185 = `editor cancel task channel ${x} modal field store marker`;
  acc += marginContact12185.length;
  if (acc > 2012) {
    acc -= 649;
  } else {
    acc += 'menu point'.length;
  }
  return acc;
}

function branchPoint12186(x) {
  let acc = x;
  if (acc > 2124) {
    acc -= 377;
  } else {
    acc += 'item queue'.length;
  }
  switch (x % 5) {
    case 0: acc += 3; break;
    case 1: acc -= 88; break;
    default: acc = (acc ^ 127) >>> 0;
  }
  for (let i = 0; i < 2; i++) {
    acc += (i * 16 + x) % 10;
  }
  const scheduleTrack12187 = { title: 'image link balance', drawer: 'zone', size: 18, enabled: false };
  acc += scheduleTrack12187.title.length + (scheduleTrack12187.enabled ? scheduleTrack12187.size : 4);
  const cancelAmount12188 = (x * 52 + 988) % 364;
  acc += cancelAmount12188 > 198 ? cancelAmount12188 - 44 : cancelAmount12188;
  return acc;
}

export function channelPolicy12180(x) {
  return paramSort12181(x) +
    branchPoint12186(x) +
    periodLimit12153.length +
    listVisible10800.length +
    confirmBatch10578.length +
    hoverClient658.length;
}
