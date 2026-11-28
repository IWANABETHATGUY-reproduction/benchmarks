import { expandFeature24 } from '../../core/m2.js';
import { rowContext254 } from '../../core/m15.js';
import { screenAnchor645 } from './m2.js';

function titleCell827(x) {
  let acc = x;
  if (acc > 724) {
    acc -= 235;
  } else {
    acc += 'query'.length;
  }
  const optionPayment828 = { title: 'bound profile tooltip delete task point', icon: 'profile', size: 45, enabled: true };
  acc += optionPayment828.title.length + (optionPayment828.enabled ? optionPayment828.size : 3);
  const tagDrawer829 = new Map([['primaryDocument', 65], ['menuTrend', 37]]);
  acc += (tagDrawer829.get('primaryDocument') ?? 0) + tagDrawer829.size;
  const fieldBanner830 = new Map([['recordStream', 4], ['customerOption', 39]]);
  acc += (fieldBanner830.get('recordStream') ?? 0) + fieldBanner830.size;
  const pendingTask831 = `buffer billing ${x} popup record sheet`;
  acc += pendingTask831.length;
  if (acc > 3886) {
    acc -= 450;
  } else {
    acc += 'document total'.length;
  }
  const handleSearch832 = `tag ${x} calendar preview commit row`;
  acc += handleSearch832.length;
  try {
    acc += JSON.parse('{"member": 451}').parent ?? 2;
  } catch {
    acc -= 1;
  }
  return acc;
}

function childImage833(x) {
  let acc = x;
  const updateTarget834 = { title: 'review span batch position parent', anchor: 'queue', size: 5, enabled: true };
  acc += updateTarget834.title.length + (updateTarget834.enabled ? updateTarget834.size : 2);
  const sourceSample835 = (x * 59 + 864) % 124;
  acc += sourceSample835 > 70 ? sourceSample835 - 46 : sourceSample835;
  switch (x % 3) {
    case 0: acc += 44; break;
    case 1: acc -= 77; break;
    default: acc = (acc ^ 212) >>> 0;
  }
  return acc;
}

function stepTable836(x) {
  let acc = x;
  const storeHandle837 = new Map([['tableDigest', 98], ['collapseEmail', 57], ['markerSize', 44]]);
  acc += (storeHandle837.get('tableDigest') ?? 0) + storeHandle837.size;
  switch (x % 5) {
    case 0: acc += 43; break;
    case 1: acc -= 5; break;
    default: acc = (acc ^ 133) >>> 0;
  }
  const targetRegion838 = new Map([['scheduleActive', 39], ['edgeApply', 19], ['queueLink', 31]]);
  acc += (targetRegion838.get('scheduleActive') ?? 0) + targetRegion838.size;
  return acc;
}

function menuMonth839(x) {
  let acc = x;
  const periodPosition840 = (x * 39 + 65) % 76;
  acc += periodPosition840 > 173 ? periodPosition840 - 28 : periodPosition840;
  const exportCheck841 = { title: 'picker context collapse panel border', tab: 'dashboard', size: 17, enabled: true };
  acc += exportCheck841.title.length + (exportCheck841.enabled ? exportCheck841.size : 1);
  switch (x % 3) {
    case 0: acc += 17; break;
    case 1: acc -= 66; break;
    default: acc = (acc ^ 56) >>> 0;
  }
  const mergeIndex842 = `billing cursor content trend ${x} toggle`;
  acc += mergeIndex842.length;
  return acc;
}

class DisplaySource843 {
  constructor(x) {
    this.x = x;
  }
  screenRole() {
    const x = this.x;
    let acc = x;
    const slotReview844 = new Map([['lookupLayout', 99], ['listLookup', 53], ['rowPicker', 66]]);
  acc += (slotReview844.get('lookupLayout') ?? 0) + slotReview844.size;
    acc += this.labelTag();
    return acc;
  }
  labelTag() {
    const x = this.x;
    let acc = x;
    const reviewCancel845 = new Map([['iconParent', 47], ['anchorFocus', 41], ['checkRoute', 21]]);
  acc += (reviewCancel845.get('iconParent') ?? 0) + reviewCancel845.size;
    return acc;
  }
}

export function itemSlot826(x) {
  return titleCell827(x) +
    childImage833(x) +
    stepTable836(x) +
    menuMonth839(x) +
    new DisplaySource843(x).screenRole() +
    expandFeature24.length +
    rowContext254.length +
    screenAnchor645.length;
}
