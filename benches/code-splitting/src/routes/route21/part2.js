import { paymentIcon7330 } from '../../features/area1/m0.js';
import { channelContact7731 } from '../../features/area1/m26.js';
import { cursorToken87 } from '../../core/m5.js';

function optionBilling8687(x) {
  let acc = x;
  try {
    acc += JSON.parse('{"date": 290}').config ?? 6;
  } catch {
    acc -= 1;
  }
  switch (x % 3) {
    case 0: acc += 11; break;
    case 1: acc -= 44; break;
    default: acc = (acc ^ 10) >>> 0;
  }
  for (let i = 0; i < 4; i++) {
    acc += (i * 59 + x) % 18;
  }
  switch (x % 4) {
    case 0: acc += 60; break;
    case 1: acc -= 96; break;
    default: acc = (acc ^ 110) >>> 0;
  }
  for (let i = 0; i < 4; i++) {
    acc += (i * 21 + x) % 14;
  }
  const styleCluster8688 = `upload child border setting position ${x} hidden screen session schedule data`;
  acc += styleCluster8688.length;
  return acc;
}

function filterData8689(x) {
  let acc = x;
  const userBranch8690 = [499, 451, 447, 225, 426, 330, 385, 415].map((n) => n * x + 8).filter((n) => n % 4 === 0);
  acc += userBranch8690.reduce((sum, n) => sum + n, 0) % 7513;
  for (let i = 0; i < 3; i++) {
    acc += (i * 54 + x) % 14;
  }
  for (let i = 0; i < 3; i++) {
    acc += (i * 22 + x) % 18;
  }
  const visibleResult8691 = new Map([['digestWorkspace', 83], ['customerFocus', 14], ['pageShadow', 16], ['clusterMember', 4]]);
  acc += (visibleResult8691.get('digestWorkspace') ?? 0) + visibleResult8691.size;
  return acc;
}

export function modeExport8686(x) {
  return optionBilling8687(x) +
    filterData8689(x) +
    paymentIcon7330.length +
    channelContact7731.length +
    cursorToken87.length;
}
