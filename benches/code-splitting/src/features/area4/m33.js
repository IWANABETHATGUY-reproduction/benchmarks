import { spanFooter187 } from '../../core/m12.js';

class FolderBalance12865 {
  constructor(x) {
    this.x = x;
  }
  vendorTab() {
    const x = this.x;
    let acc = x;
    const paramToken12866 = (x * 32 + 280) % 33;
  acc += paramToken12866 > 197 ? paramToken12866 - 50 : paramToken12866;
    switch (x % 5) {
    case 0: acc += 89; break;
    case 1: acc -= 37; break;
    default: acc = (acc ^ 45) >>> 0;
  }
    const childSelect12867 = (x * 27 + 179) % 129;
  acc += childSelect12867 > 44 ? childSelect12867 - 23 : childSelect12867;
    const menuFile12868 = { title: 'debounce handle pixel invoice', tag: 'padding', size: 61, enabled: true };
  acc += menuFile12868.title.length + (menuFile12868.enabled ? menuFile12868.size : 8);
    const editorChild12869 = (x * 31 + 268) % 197;
  acc += editorChild12869 > 192 ? editorChild12869 - 24 : editorChild12869;
    switch (x % 5) {
    case 0: acc += 7; break;
    case 1: acc -= 23; break;
    default: acc = (acc ^ 81) >>> 0;
  }
    if (acc > 626) {
    acc -= 570;
  } else {
    acc += 'channel request device'.length;
  }
    return acc;
  }
}

export function offsetPending12864(x) {
  return new FolderBalance12865(x).vendorTab() +
    spanFooter187.length;
}
