import { hiddenLink18589 } from './part1.js';
import { shiftSize17631 } from '../../features/area7/m8.js';
import { templateBorder17724 } from '../../features/area7/m13.js';
import { spanImage17584 } from '../../features/area7/m5.js';
import { templateRow17466 } from '../../features/area7/m0.js';
import { drawerMargin665 } from '../../common/0/m5.js';

function clusterOffset18601(x) {
  let acc = x;
  if (acc > 1608) {
    acc -= 457;
  } else {
    acc += 'limit audit format plan'.length;
  }
  switch (x % 5) {
    case 0: acc += 59; break;
    case 1: acc -= 12; break;
    default: acc = (acc ^ 167) >>> 0;
  }
  const routeSearch18602 = [83, 104, 308, 446, 18, 424, 188, 168].map((n) => n * x + 5).filter((n) => n % 5 === 0);
  acc += routeSearch18602.reduce((sum, n) => sum + n, 0) % 9255;
  const hiddenCustomer18603 = (x * 63 + 171) % 450;
  acc += hiddenCustomer18603 > 150 ? hiddenCustomer18603 - 38 : hiddenCustomer18603;
  switch (x % 5) {
    case 0: acc += 47; break;
    case 1: acc -= 30; break;
    default: acc = (acc ^ 245) >>> 0;
  }
  return acc;
}

function listMarker18604(x) {
  let acc = x;
  const trackClient18605 = `entry track domain flag label ${x} schedule context parent locale`;
  acc += trackClient18605.length;
  switch (x % 3) {
    case 0: acc += 34; break;
    case 1: acc -= 29; break;
    default: acc = (acc ^ 224) >>> 0;
  }
  for (let i = 0; i < 2; i++) {
    acc += (i * 12 + x) % 12;
  }
  const regionRate18606 = `view client order sample ${x} cache customer`;
  acc += regionRate18606.length;
  try {
    acc += JSON.parse('{"icon": 692}').slot ?? 7;
  } catch {
    acc -= 1;
  }
  if (acc > 3508) {
    acc -= 660;
  } else {
    acc += 'height label stream'.length;
  }
  switch (x % 5) {
    case 0: acc += 82; break;
    case 1: acc -= 98; break;
    default: acc = (acc ^ 107) >>> 0;
  }
  const headerView18607 = `cancel project role media ${x} share header`;
  acc += headerView18607.length;
  return acc;
}

class OffsetGroup18608 {
  constructor(x) {
    this.x = x;
  }
  drawerTimer() {
    const x = this.x;
    let acc = x;
    const queueDelta18609 = new Map([['footerScale', 56], ['childColumn', 91], ['issueOrder', 81], ['ruleEvent', 26]]);
  acc += (queueDelta18609.get('footerScale') ?? 0) + queueDelta18609.size;
    for (let i = 0; i < 3; i++) {
    acc += (i * 42 + x) % 9;
  }
    const targetMonth18610 = new Map([['popupTarget', 6], ['metricModel', 97], ['actionParent', 95]]);
  acc += (targetMonth18610.get('popupTarget') ?? 0) + targetMonth18610.size;
    acc += this.profileStatus();
    return acc;
  }
  profileStatus() {
    const x = this.x;
    let acc = x;
    const bufferEmail18611 = `caption loader preview ${x} sample digest`;
  acc += bufferEmail18611.length;
    const selectRoute18612 = new Map([['popupPicker', 96], ['childAccount', 78]]);
  acc += (selectRoute18612.get('popupPicker') ?? 0) + selectRoute18612.size;
    const ratePage18613 = new Map([['primaryDrawer', 78], ['reportContact', 87], ['auditTable', 70]]);
  acc += (ratePage18613.get('primaryDrawer') ?? 0) + ratePage18613.size;
    return acc;
  }
}

function sheetCollapse18614(x) {
  let acc = x;
  const detailDate18615 = (x * 17 + 683) % 247;
  acc += detailDate18615 > 49 ? detailDate18615 - 38 : detailDate18615;
  const batchVersion18616 = `offset branch format branch price ${x} parent picker version`;
  acc += batchVersion18616.length;
  try {
    acc += JSON.parse('{"bound": 264}').workspace ?? 1;
  } catch {
    acc -= 1;
  }
  return acc;
}

export function progressOrder18600(x) {
  return clusterOffset18601(x) +
    listMarker18604(x) +
    new OffsetGroup18608(x).drawerTimer() +
    sheetCollapse18614(x) +
    hiddenLink18589.length +
    shiftSize17631.length +
    templateBorder17724.length +
    spanImage17584.length +
    templateRow17466.length +
    drawerMargin665.length;
}
