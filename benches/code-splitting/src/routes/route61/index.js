import { detailClose14740 } from './part0.js';
import { auditLimit0 } from '../../core/m0.js';

class EntryPanel14754 {
  constructor(x) {
    this.x = x;
  }
  cityOwner() {
    const x = this.x;
    let acc = x;
    for (let i = 0; i < 3; i++) {
    acc += (i * 13 + x) % 12;
  }
    if (acc > 4688) {
    acc -= 310;
  } else {
    acc += 'calendar'.length;
  }
    acc += this.colorAnchor();
    return acc;
  }
  colorAnchor() {
    const x = this.x;
    let acc = x;
    if (acc > 4904) {
    acc -= 614;
  } else {
    acc += 'delete issue'.length;
  }
    const filterDelta14755 = `index tooltip title confirm ${x} commit banner`;
  acc += filterDelta14755.length;
    return acc;
  }
}

export function totalHeight14753(x) {
  return new EntryPanel14754(x).cityOwner() +
    detailClose14740.length +
    auditLimit0.length;
}

export default function render(x) {
  return totalHeight14753(x);
}
