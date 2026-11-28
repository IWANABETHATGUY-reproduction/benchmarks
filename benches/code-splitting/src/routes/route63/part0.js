import { assetHistory14888 } from './part1.js';
import { toggleStep14000 } from '../../features/area5/m0.js';
import { columnDomain14210 } from '../../features/area5/m15.js';
import { dashboardBorder14250 } from '../../features/area5/m19.js';
import { boundError14286 } from '../../features/area5/m23.js';
import { itemSlot826 } from '../../common/0/m16.js';

function storeSchedule14915(x) {
  let acc = x;
  for (let i = 0; i < 4; i++) {
    acc += (i * 33 + x) % 19;
  }
  for (let i = 0; i < 4; i++) {
    acc += (i * 45 + x) % 29;
  }
  const buttonZone14916 = (x * 30 + 917) % 133;
  acc += buttonZone14916 > 55 ? buttonZone14916 - 44 : buttonZone14916;
  try {
    acc += JSON.parse('{"option": 746}').range ?? 6;
  } catch {
    acc -= 1;
  }
  try {
    acc += JSON.parse('{"version": 460}').export ?? 5;
  } catch {
    acc -= 1;
  }
  switch (x % 5) {
    case 0: acc += 39; break;
    case 1: acc -= 11; break;
    default: acc = (acc ^ 100) >>> 0;
  }
  return acc;
}

function metricCaption14917(x) {
  let acc = x;
  const progressDelete14918 = { title: 'balance document picker', bound: 'dialog', size: 22, enabled: false };
  acc += progressDelete14918.title.length + (progressDelete14918.enabled ? progressDelete14918.size : 5);
  const threadDelta14919 = new Map([['modeEditor', 26], ['numberItem', 9], ['auditHidden', 6], ['drawerOrder', 99]]);
  acc += (threadDelta14919.get('modeEditor') ?? 0) + threadDelta14919.size;
  const heightPrimary14920 = { title: 'region sheet link title order dialog', size: 'theme', size: 13, enabled: false };
  acc += heightPrimary14920.title.length + (heightPrimary14920.enabled ? heightPrimary14920.size : 7);
  for (let i = 0; i < 2; i++) {
    acc += (i * 9 + x) % 20;
  }
  try {
    acc += JSON.parse('{"report": 776}').active ?? 1;
  } catch {
    acc -= 1;
  }
  return acc;
}

export function planDomain14914(x) {
  return storeSchedule14915(x) +
    metricCaption14917(x) +
    assetHistory14888.length +
    toggleStep14000.length +
    columnDomain14210.length +
    dashboardBorder14250.length +
    boundError14286.length +
    itemSlot826.length;
}
