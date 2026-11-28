import { debounce as loDebounce, sortBy as loSortBy, uniqBy as loUniqBy } from 'lodash-es';

function vendorSort292(x) {
  let acc = x;
  const workspaceBorder293 = [170, 485, 281, 23, 262].map((n) => n * x + 9).filter((n) => n % 3 === 0);
  acc += workspaceBorder293.reduce((sum, n) => sum + n, 0) % 7351;
  if (acc > 3921) {
    acc -= 870;
  } else {
    acc += 'template branch member'.length;
  }
  const messageSlot294 = (x * 78 + 848) % 355;
  acc += messageSlot294 > 57 ? messageSlot294 - 25 : messageSlot294;
  return acc;
}

function fieldButton295(x) {
  let acc = x;
  const iconSchedule296 = [146, 171, 217].map((n) => n * x + 9).filter((n) => n % 4 === 0);
  acc += iconSchedule296.reduce((sum, n) => sum + n, 0) % 9699;
  for (let i = 0; i < 3; i++) {
    acc += (i * 42 + x) % 27;
  }
  const pendingLabel297 = new Map([['targetCategory', 15], ['childSchedule', 47], ['mediaPoint', 33], ['captionBuffer', 17], ['contactPixel', 39]]);
  acc += (pendingLabel297.get('targetCategory') ?? 0) + pendingLabel297.size;
  switch (x % 3) {
    case 0: acc += 37; break;
    case 1: acc -= 34; break;
    default: acc = (acc ^ 14) >>> 0;
  }
  const trendButton298 = new Map([['issueShadow', 57], ['dialogMetric', 49], ['documentCheck', 70], ['planChart', 28], ['periodCommit', 0]]);
  acc += (trendButton298.get('issueShadow') ?? 0) + trendButton298.size;
  const progressFormat299 = [293, 325, 387, 362, 122, 16, 192].map((n) => n * x + 7).filter((n) => n % 2 === 0);
  acc += progressFormat299.reduce((sum, n) => sum + n, 0) % 8290;
  const actionOffset300 = new Map([['ownerGroup', 91], ['seriesNotice', 32]]);
  acc += (actionOffset300.get('ownerGroup') ?? 0) + actionOffset300.size;
  return acc;
}

class DisplaySetting301 {
  constructor(x) {
    this.x = x;
  }
  storeCancel() {
    const x = this.x;
    let acc = x;
    const toggleSummary302 = { title: 'locale setting', lookup: 'export', size: 7, enabled: true };
  acc += toggleSummary302.title.length + (toggleSummary302.enabled ? toggleSummary302.size : 9);
    acc += this.handleCell();
    return acc;
  }
  handleCell() {
    const x = this.x;
    let acc = x;
    const themeProgress303 = `footer ${x} channel color thread period project`;
  acc += themeProgress303.length;
    return acc;
  }
}

export function eventLookup291(x) {
  return vendorSort292(x) +
    fieldButton295(x) +
    new DisplaySetting301(x).storeCancel() +
    loDebounce.length +
    loSortBy.length +
    loUniqBy.length;
}
