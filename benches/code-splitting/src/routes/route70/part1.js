import { fieldVersion15614 } from './part2.js';
import { slotHidden14114 } from '../../features/area5/m6.js';
import { colorReport14499 } from '../../features/area5/m35.js';
import { sizeTeam14006 } from '../../features/area5/m1.js';
import { toggleStep14000 } from '../../features/area5/m0.js';
import { cartCategory631 } from '../../common/0/m0.js';

function activeClient15625(x) {
  let acc = x;
  const debounceChild15626 = `window message store ${x} section theme request`;
  acc += debounceChild15626.length;
  const shiftChart15627 = { title: 'store display setting owner height', upload: 'button', size: 31, enabled: true };
  acc += shiftChart15627.title.length + (shiftChart15627.enabled ? shiftChart15627.size : 9);
  if (acc > 2346) {
    acc -= 902;
  } else {
    acc += 'hidden chart store model'.length;
  }
  const regionOrder15628 = [167, 314, 430, 157, 289].map((n) => n * x + 2).filter((n) => n % 4 === 0);
  acc += regionOrder15628.reduce((sum, n) => sum + n, 0) % 1448;
  if (acc > 1480) {
    acc -= 997;
  } else {
    acc += 'workspace menu view progress'.length;
  }
  return acc;
}

function shadowThread15629(x) {
  let acc = x;
  const sortPending15630 = [449, 293, 334, 385, 194, 159, 73, 428].map((n) => n * x + 2).filter((n) => n % 5 === 0);
  acc += sortPending15630.reduce((sum, n) => sum + n, 0) % 8559;
  for (let i = 0; i < 3; i++) {
    acc += (i * 19 + x) % 30;
  }
  if (acc > 3910) {
    acc -= 652;
  } else {
    acc += 'profile city notice'.length;
  }
  return acc;
}

function tableMarker15631(x) {
  let acc = x;
  const sizeMember15632 = `stream loader ${x} invoice shift cursor payment date`;
  acc += sizeMember15632.length;
  const hiddenLookup15633 = [128, 374, 70, 214].map((n) => n * x + 6).filter((n) => n % 3 === 0);
  acc += hiddenLookup15633.reduce((sum, n) => sum + n, 0) % 5210;
  for (let i = 0; i < 2; i++) {
    acc += (i * 71 + x) % 9;
  }
  return acc;
}

class BorderPath15634 {
  constructor(x) {
    this.x = x;
  }
  pagePolicy() {
    const x = this.x;
    let acc = x;
    for (let i = 0; i < 3; i++) {
    acc += (i * 69 + x) % 24;
  }
    acc += this.scopeBuffer();
    return acc;
  }
  scopeBuffer() {
    const x = this.x;
    let acc = x;
    const widthDevice15635 = new Map([['contextLookup', 15], ['heightRule', 48], ['blockVendor', 16], ['layoutTab', 1], ['projectBadge', 14]]);
  acc += (widthDevice15635.get('contextLookup') ?? 0) + widthDevice15635.size;
    return acc;
  }
}

export function fileSummary15624(x) {
  return activeClient15625(x) +
    shadowThread15629(x) +
    tableMarker15631(x) +
    new BorderPath15634(x).pagePolicy() +
    fieldVersion15614.length +
    slotHidden14114.length +
    colorReport14499.length +
    sizeTeam14006.length +
    toggleStep14000.length +
    cartCategory631.length;
}
