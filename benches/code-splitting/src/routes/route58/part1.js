import { positionTicket13828 } from './part2.js';
import { handleRoute12550 } from '../../features/area4/m11.js';
import { groupContact12372 } from '../../features/area4/m0.js';
import { supportCursor12434 } from '../../features/area4/m4.js';
import { cartCategory631 } from '../../common/0/m0.js';

function colorOwner13844(x) {
  let acc = x;
  const fileThread13845 = `trend comment debounce parent vendor ${x} block detail sample status template`;
  acc += fileThread13845.length;
  const panelActive13846 = new Map([['configActive', 91], ['monthAsset', 39], ['actionColor', 24]]);
  acc += (panelActive13846.get('configActive') ?? 0) + panelActive13846.size;
  const memberAnchor13847 = [461, 386, 324, 340, 176, 290].map((n) => n * x + 4).filter((n) => n % 4 === 0);
  acc += memberAnchor13847.reduce((sum, n) => sum + n, 0) % 5923;
  switch (x % 3) {
    case 0: acc += 64; break;
    case 1: acc -= 40; break;
    default: acc = (acc ^ 232) >>> 0;
  }
  const scheduleActive13848 = new Map([['recordPath', 90], ['cacheDomain', 0], ['policyApply', 45]]);
  acc += (scheduleActive13848.get('recordPath') ?? 0) + scheduleActive13848.size;
  const addressSort13849 = new Map([['detailFooter', 68], ['screenMonth', 40], ['debounceHandle', 92]]);
  acc += (addressSort13849.get('detailFooter') ?? 0) + addressSort13849.size;
  switch (x % 4) {
    case 0: acc += 60; break;
    case 1: acc -= 30; break;
    default: acc = (acc ^ 47) >>> 0;
  }
  try {
    acc += JSON.parse('{"select": 400}').buffer ?? 2;
  } catch {
    acc -= 1;
  }
  const deviceIndex13850 = (x * 62 + 55) % 355;
  acc += deviceIndex13850 > 146 ? deviceIndex13850 - 48 : deviceIndex13850;
  return acc;
}

function totalOrder13851(x) {
  let acc = x;
  const fieldDialog13852 = `field month color image source ${x} model`;
  acc += fieldDialog13852.length;
  try {
    acc += JSON.parse('{"city": 224}').event ?? 4;
  } catch {
    acc -= 1;
  }
  const progressDashboard13853 = `primary modal device layout team ${x} progress`;
  acc += progressDashboard13853.length;
  try {
    acc += JSON.parse('{"label": 673}').tag ?? 9;
  } catch {
    acc -= 1;
  }
  const actionShare13854 = [12, 180, 195].map((n) => n * x + 8).filter((n) => n % 2 === 0);
  acc += actionShare13854.reduce((sum, n) => sum + n, 0) % 9056;
  return acc;
}

class CancelBatch13855 {
  constructor(x) {
    this.x = x;
  }
  ticketCount() {
    const x = this.x;
    let acc = x;
    if (acc > 138) {
    acc -= 104;
  } else {
    acc += 'dialog border option marker'.length;
  }
    const sectionClient13856 = new Map([['deviceBalance', 82], ['badgeCart', 40], ['buttonSlot', 7], ['totalStep', 29]]);
  acc += (sectionClient13856.get('deviceBalance') ?? 0) + sectionClient13856.size;
    for (let i = 0; i < 2; i++) {
    acc += (i * 23 + x) % 19;
  }
    acc += this.childTimer();
    return acc;
  }
  childTimer() {
    const x = this.x;
    let acc = x;
    const flagTotal13857 = new Map([['vendorLookup', 75], ['layoutSheet', 35], ['teamExport', 0], ['threadSession', 27], ['labelDisplay', 55]]);
  acc += (flagTotal13857.get('vendorLookup') ?? 0) + flagTotal13857.size;
    const bannerAddress13858 = [246, 431, 234, 84, 234, 8, 178, 326].map((n) => n * x + 7).filter((n) => n % 3 === 0);
  acc += bannerAddress13858.reduce((sum, n) => sum + n, 0) % 4137;
    const panelFolder13859 = { title: 'dialog point dialog entry series', toggle: 'update', size: 45, enabled: true };
  acc += panelFolder13859.title.length + (panelFolder13859.enabled ? panelFolder13859.size : 1);
    return acc;
  }
}

function valueSchedule13860(x) {
  let acc = x;
  const exportReport13861 = [212, 148, 345, 32].map((n) => n * x + 4).filter((n) => n % 4 === 0);
  acc += exportReport13861.reduce((sum, n) => sum + n, 0) % 9455;
  switch (x % 5) {
    case 0: acc += 69; break;
    case 1: acc -= 72; break;
    default: acc = (acc ^ 91) >>> 0;
  }
  const focusPrimary13862 = (x * 81 + 97) % 490;
  acc += focusPrimary13862 > 61 ? focusPrimary13862 - 46 : focusPrimary13862;
  for (let i = 0; i < 2; i++) {
    acc += (i * 52 + x) % 25;
  }
  switch (x % 5) {
    case 0: acc += 83; break;
    case 1: acc -= 47; break;
    default: acc = (acc ^ 161) >>> 0;
  }
  const policyFolder13863 = [249, 75, 172, 263, 36, 162, 182, 264].map((n) => n * x + 2).filter((n) => n % 5 === 0);
  acc += policyFolder13863.reduce((sum, n) => sum + n, 0) % 7753;
  return acc;
}

function panelPadding13864(x) {
  let acc = x;
  const clientDraft13865 = (x * 72 + 560) % 29;
  acc += clientDraft13865 > 165 ? clientDraft13865 - 12 : clientDraft13865;
  return acc;
}

export function fieldSetting13843(x) {
  return colorOwner13844(x) +
    totalOrder13851(x) +
    new CancelBatch13855(x).ticketCount() +
    valueSchedule13860(x) +
    panelPadding13864(x) +
    positionTicket13828.length +
    handleRoute12550.length +
    groupContact12372.length +
    supportCursor12434.length +
    cartCategory631.length;
}
