import { styleTag22534 } from './part1.js';
import { toggleTarget21432 } from '../../features/area9/m13.js';
import { domainBadge21248 } from '../../features/area9/m0.js';
import { pickerColor21299 } from '../../features/area9/m3.js';
import { cartCategory631 } from '../../common/0/m0.js';

function tabFocus22561(x) {
  let acc = x;
  for (let i = 0; i < 2; i++) {
    acc += (i * 57 + x) % 14;
  }
  const panelHidden22562 = [413, 437, 143].map((n) => n * x + 3).filter((n) => n % 5 === 0);
  acc += panelHidden22562.reduce((sum, n) => sum + n, 0) % 8019;
  if (acc > 1856) {
    acc -= 406;
  } else {
    acc += 'group'.length;
  }
  const positionValue22563 = [274, 311, 232, 36, 58, 486, 489, 384].map((n) => n * x + 7).filter((n) => n % 3 === 0);
  acc += positionValue22563.reduce((sum, n) => sum + n, 0) % 4017;
  return acc;
}

function workspaceUser22564(x) {
  let acc = x;
  const spanAmount22565 = { title: 'count caption', query: 'channel', size: 54, enabled: true };
  acc += spanAmount22565.title.length + (spanAmount22565.enabled ? spanAmount22565.size : 9);
  switch (x % 3) {
    case 0: acc += 17; break;
    case 1: acc -= 45; break;
    default: acc = (acc ^ 186) >>> 0;
  }
  const loaderPrimary22566 = (x * 15 + 329) % 219;
  acc += loaderPrimary22566 > 7 ? loaderPrimary22566 - 28 : loaderPrimary22566;
  const requestMonth22567 = (x * 53 + 877) % 187;
  acc += requestMonth22567 > 138 ? requestMonth22567 - 43 : requestMonth22567;
  try {
    acc += JSON.parse('{"title": 502}').thread ?? 7;
  } catch {
    acc -= 1;
  }
  const codeList22568 = `label ${x} record`;
  acc += codeList22568.length;
  switch (x % 3) {
    case 0: acc += 89; break;
    case 1: acc -= 88; break;
    default: acc = (acc ^ 161) >>> 0;
  }
  const memberHover22569 = (x * 47 + 64) % 188;
  acc += memberHover22569 > 55 ? memberHover22569 - 13 : memberHover22569;
  return acc;
}

class BlockBlock22570 {
  constructor(x) {
    this.x = x;
  }
  versionQuery() {
    const x = this.x;
    let acc = x;
    const targetScreen22571 = [3, 28, 86, 322, 260].map((n) => n * x + 7).filter((n) => n % 3 === 0);
  acc += targetScreen22571.reduce((sum, n) => sum + n, 0) % 6717;
    const contactEditor22572 = (x * 16 + 413) % 289;
  acc += contactEditor22572 > 45 ? contactEditor22572 - 29 : contactEditor22572;
    const priceUser22573 = `theme modal ticket filter rule ${x} position owner cancel value`;
  acc += priceUser22573.length;
    const blockMenu22574 = { title: 'filter hover region focus select', ticket: 'workspace', size: 37, enabled: true };
  acc += blockMenu22574.title.length + (blockMenu22574.enabled ? blockMenu22574.size : 3);
    const branchChild22575 = [413, 236, 64, 300, 298, 122, 136, 312].map((n) => n * x + 5).filter((n) => n % 3 === 0);
  acc += branchChild22575.reduce((sum, n) => sum + n, 0) % 8829;
    return acc;
  }
}

export function issueBalance22560(x) {
  return tabFocus22561(x) +
    workspaceUser22564(x) +
    new BlockBlock22570(x).versionQuery() +
    styleTag22534.length +
    toggleTarget21432.length +
    domainBadge21248.length +
    pickerColor21299.length +
    cartCategory631.length;
}
