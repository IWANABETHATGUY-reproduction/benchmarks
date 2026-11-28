import { sortBy as loSortBy, debounce as loDebounce } from 'lodash-es';
import { confirmSlot53 } from '../../core/m3.js';
import { expandFeature24 } from '../../core/m2.js';

function cancelPicker1210(x) {
  let acc = x;
  const menuWindow1211 = (x * 58 + 235) % 50;
  acc += menuWindow1211 > 133 ? menuWindow1211 - 26 : menuWindow1211;
  if (acc > 2445) {
    acc -= 870;
  } else {
    acc += 'search modal hidden month'.length;
  }
  const dateStream1212 = new Map([['shadowRow', 56], ['devicePanel', 22]]);
  acc += (dateStream1212.get('shadowRow') ?? 0) + dateStream1212.size;
  for (let i = 0; i < 2; i++) {
    acc += (i * 5 + x) % 20;
  }
  switch (x % 3) {
    case 0: acc += 85; break;
    case 1: acc -= 21; break;
    default: acc = (acc ^ 107) >>> 0;
  }
  for (let i = 0; i < 4; i++) {
    acc += (i * 64 + x) % 21;
  }
  return acc;
}

class ScaleSupport1213 {
  constructor(x) {
    this.x = x;
  }
  collapseRule() {
    const x = this.x;
    let acc = x;
    const countSelect1214 = new Map([['roleResult', 10], ['policyPanel', 72], ['amountTemplate', 64]]);
  acc += (countSelect1214.get('roleResult') ?? 0) + countSelect1214.size;
    acc += this.hoverUser();
    acc += this.sectionUser();
    return acc;
  }
  hoverUser() {
    const x = this.x;
    let acc = x;
    const listModel1215 = new Map([['workspaceTable', 68], ['folderAccount', 22], ['supportPicker', 20], ['checkHistory', 76]]);
  acc += (listModel1215.get('workspaceTable') ?? 0) + listModel1215.size;
    return acc;
  }
  sectionUser() {
    const x = this.x;
    let acc = x;
    const borderPolicy1216 = new Map([['routeReport', 65], ['queryExport', 31], ['assetTimer', 41], ['commitInput', 16]]);
  acc += (borderPolicy1216.get('routeReport') ?? 0) + borderPolicy1216.size;
    return acc;
  }
}

export function noticeProfile1209(x) {
  return cancelPicker1210(x) +
    new ScaleSupport1213(x).collapseRule() +
    loSortBy.length +
    loDebounce.length +
    confirmSlot53.length +
    expandFeature24.length;
}
