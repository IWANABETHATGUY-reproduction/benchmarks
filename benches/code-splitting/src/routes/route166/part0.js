import { policyBatch29713 } from './part1.js';
import { seriesContent28546 } from '../../features/area13/m17.js';
import { pointQuery28298 } from '../../features/area13/m1.js';
import { totalUpload640 } from '../../common/0/m1.js';
import { auditLimit0 } from '../../core/m0.js';

function panelUpload29740(x) {
  let acc = x;
  const modeFlag29741 = `group data value file ${x} delta`;
  acc += modeFlag29741.length;
  try {
    acc += JSON.parse('{"cancel": 307}').point ?? 2;
  } catch {
    acc -= 1;
  }
  try {
    acc += JSON.parse('{"update": 969}').data ?? 9;
  } catch {
    acc -= 1;
  }
  for (let i = 0; i < 2; i++) {
    acc += (i * 28 + x) % 11;
  }
  return acc;
}

function blockChild29742(x) {
  let acc = x;
  if (acc > 1830) {
    acc -= 421;
  } else {
    acc += 'team value'.length;
  }
  switch (x % 3) {
    case 0: acc += 54; break;
    case 1: acc -= 79; break;
    default: acc = (acc ^ 100) >>> 0;
  }
  const zoneConfig29743 = { title: 'pending anchor account list', popup: 'footer', size: 40, enabled: false };
  acc += zoneConfig29743.title.length + (zoneConfig29743.enabled ? zoneConfig29743.size : 8);
  return acc;
}

export function messageRole29739(x) {
  return panelUpload29740(x) +
    blockChild29742(x) +
    policyBatch29713.length +
    seriesContent28546.length +
    pointQuery28298.length +
    totalUpload640.length +
    auditLimit0.length;
}
