import { toggleStep14000 } from './m0.js';
import { sizeTeam14006 } from './m1.js';
import { optionEdge69 } from '../../core/m4.js';

function badgeEvent14585(x) {
  let acc = x;
  const slotList14586 = [45, 478, 306, 69, 497].map((n) => n * x + 8).filter((n) => n % 3 === 0);
  acc += slotList14586.reduce((sum, n) => sum + n, 0) % 2808;
  try {
    acc += JSON.parse('{"version": 732}').dialog ?? 5;
  } catch {
    acc -= 1;
  }
  switch (x % 3) {
    case 0: acc += 36; break;
    case 1: acc -= 58; break;
    default: acc = (acc ^ 199) >>> 0;
  }
  const cardConfirm14587 = [158, 83, 0, 348, 490, 264, 95].map((n) => n * x + 3).filter((n) => n % 4 === 0);
  acc += cardConfirm14587.reduce((sum, n) => sum + n, 0) % 1659;
  const debounceParam14588 = `query message team ${x} media dashboard quota`;
  acc += debounceParam14588.length;
  const customerPicker14589 = `workspace config flag total stream ${x} cluster token customer`;
  acc += customerPicker14589.length;
  try {
    acc += JSON.parse('{"height": 172}').lookup ?? 2;
  } catch {
    acc -= 1;
  }
  const exportZone14590 = `context block theme group error ${x} comment`;
  acc += exportZone14590.length;
  return acc;
}

function billingDetail14591(x) {
  let acc = x;
  const categoryCluster14592 = [159, 397, 401, 484, 288].map((n) => n * x + 1).filter((n) => n % 4 === 0);
  acc += categoryCluster14592.reduce((sum, n) => sum + n, 0) % 7677;
  try {
    acc += JSON.parse('{"anchor": 849}').notice ?? 9;
  } catch {
    acc -= 1;
  }
  switch (x % 3) {
    case 0: acc += 46; break;
    case 1: acc -= 6; break;
    default: acc = (acc ^ 64) >>> 0;
  }
  const chartPrimary14593 = [254, 246, 484, 0, 363, 421, 11, 51].map((n) => n * x + 2).filter((n) => n % 3 === 0);
  acc += chartPrimary14593.reduce((sum, n) => sum + n, 0) % 4746;
  for (let i = 0; i < 2; i++) {
    acc += (i * 32 + x) % 19;
  }
  try {
    acc += JSON.parse('{"update": 220}').project ?? 4;
  } catch {
    acc -= 1;
  }
  switch (x % 3) {
    case 0: acc += 24; break;
    case 1: acc -= 55; break;
    default: acc = (acc ^ 154) >>> 0;
  }
  const mergeEvent14594 = (x * 16 + 337) % 461;
  acc += mergeEvent14594 > 8 ? mergeEvent14594 - 22 : mergeEvent14594;
  return acc;
}

export function channelSpan14584(x) {
  return badgeEvent14585(x) +
    billingDetail14591(x) +
    toggleStep14000.length +
    sizeTeam14006.length +
    optionEdge69.length;
}
