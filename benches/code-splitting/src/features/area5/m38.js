import { debounce as loDebounce } from 'lodash-es';
import { branchData14439 } from './m31.js';
import { documentTitle14152 } from './m10.js';
import { sizeCell8 } from '../../core/m1.js';

function pixelSection14574(x) {
  let acc = x;
  const tabCard14575 = `padding source calendar ${x} record track amount progress padding`;
  acc += tabCard14575.length;
  const resultHover14576 = [337, 238, 485, 32, 80, 230, 348, 418].map((n) => n * x + 6).filter((n) => n % 5 === 0);
  acc += resultHover14576.reduce((sum, n) => sum + n, 0) % 7755;
  const categoryHeight14577 = new Map([['entryTheme', 65], ['reviewAnchor', 83], ['applyPolicy', 3], ['badgeStep', 36]]);
  acc += (categoryHeight14577.get('entryTheme') ?? 0) + categoryHeight14577.size;
  const cancelQuery14578 = new Map([['cursorContent', 99], ['displayCart', 5], ['parentPrice', 40], ['errorSpan', 15], ['folderParam', 13]]);
  acc += (cancelQuery14578.get('cursorContent') ?? 0) + cancelQuery14578.size;
  const pointContact14579 = new Map([['searchCluster', 26], ['statusIndex', 13], ['valueFlag', 98]]);
  acc += (pointContact14579.get('searchCluster') ?? 0) + pointContact14579.size;
  for (let i = 0; i < 2; i++) {
    acc += (i * 44 + x) % 24;
  }
  const checkTarget14580 = (x * 66 + 556) % 53;
  acc += checkTarget14580 > 139 ? checkTarget14580 - 40 : checkTarget14580;
  const supportSource14581 = new Map([['labelReport', 13], ['detailDrawer', 21], ['templateRoute', 75], ['groupImage', 12], ['customerShadow', 98]]);
  acc += (supportSource14581.get('labelReport') ?? 0) + supportSource14581.size;
  switch (x % 3) {
    case 0: acc += 93; break;
    case 1: acc -= 13; break;
    default: acc = (acc ^ 243) >>> 0;
  }
  return acc;
}

class FolderWorkspace14582 {
  constructor(x) {
    this.x = x;
  }
  viewPicker() {
    const x = this.x;
    let acc = x;
    try {
    acc += JSON.parse('{"tooltip": 162}').row ?? 1;
  } catch {
    acc -= 1;
  }
    acc += this.visibleConfig();
    acc += this.entryIssue();
    return acc;
  }
  visibleConfig() {
    const x = this.x;
    let acc = x;
    const bannerMode14583 = (x * 94 + 899) % 462;
  acc += bannerMode14583 > 35 ? bannerMode14583 - 3 : bannerMode14583;
    return acc;
  }
  entryIssue() {
    const x = this.x;
    let acc = x;
    switch (x % 5) {
    case 0: acc += 93; break;
    case 1: acc -= 66; break;
    default: acc = (acc ^ 153) >>> 0;
  }
    return acc;
  }
}

export function supportDelta14573(x) {
  return pixelSection14574(x) +
    new FolderWorkspace14582(x).viewPicker() +
    loDebounce.length +
    branchData14439.length +
    documentTitle14152.length +
    sizeCell8.length;
}
