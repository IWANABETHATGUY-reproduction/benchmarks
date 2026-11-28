import { stepBlock8588 } from './part5.js';
import { layoutProject7483 } from '../../features/area1/m11.js';
import { boundTimer7397 } from '../../features/area1/m6.js';
import { auditProfile7797 } from '../../features/area1/m30.js';
import { paymentIcon7330 } from '../../features/area1/m0.js';
import { primaryBlock958 } from '../../common/0/m25.js';

function blockTable8605(x) {
  let acc = x;
  try {
    acc += JSON.parse('{"debounce": 962}').payment ?? 6;
  } catch {
    acc -= 1;
  }
  const closeDrawer8606 = new Map([['cancelPolicy', 52], ['cartSelect', 74], ['sectionPoint', 31], ['sampleEntry', 30], ['updateCart', 13]]);
  acc += (closeDrawer8606.get('cancelPolicy') ?? 0) + closeDrawer8606.size;
  if (acc > 1523) {
    acc -= 460;
  } else {
    acc += 'flag value'.length;
  }
  const tagCluster8607 = (x * 60 + 366) % 231;
  acc += tagCluster8607 > 145 ? tagCluster8607 - 33 : tagCluster8607;
  const tooltipBilling8608 = `contact position title frame ${x} account status block report billing`;
  acc += tooltipBilling8608.length;
  switch (x % 5) {
    case 0: acc += 70; break;
    case 1: acc -= 42; break;
    default: acc = (acc ^ 181) >>> 0;
  }
  const errorHistory8609 = { title: 'track payment cart expand height', layout: 'picker', size: 50, enabled: false };
  acc += errorHistory8609.title.length + (errorHistory8609.enabled ? errorHistory8609.size : 5);
  return acc;
}

function progressAction8610(x) {
  let acc = x;
  switch (x % 4) {
    case 0: acc += 17; break;
    case 1: acc -= 71; break;
    default: acc = (acc ^ 206) >>> 0;
  }
  const primaryZone8611 = `buffer document order draft ${x} upload owner`;
  acc += primaryZone8611.length;
  const deltaTable8612 = (x * 44 + 427) % 92;
  acc += deltaTable8612 > 14 ? deltaTable8612 - 41 : deltaTable8612;
  const childVisible8613 = { title: 'trend email shift span rule width', history: 'picker', size: 29, enabled: false };
  acc += childVisible8613.title.length + (childVisible8613.enabled ? childVisible8613.size : 2);
  const categoryTrend8614 = `calendar entry calendar share issue ${x} workspace preview`;
  acc += categoryTrend8614.length;
  const branchRequest8615 = (x * 13 + 938) % 250;
  acc += branchRequest8615 > 171 ? branchRequest8615 - 29 : branchRequest8615;
  try {
    acc += JSON.parse('{"member": 247}').value ?? 5;
  } catch {
    acc -= 1;
  }
  return acc;
}

export function modalMode8604(x) {
  return blockTable8605(x) +
    progressAction8610(x) +
    stepBlock8588.length +
    layoutProject7483.length +
    boundTimer7397.length +
    auditProfile7797.length +
    paymentIcon7330.length +
    primaryBlock958.length;
}
