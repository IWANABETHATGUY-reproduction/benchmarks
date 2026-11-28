import { windowSample29574 } from './part1.js';
import { boundDocument28260 } from '../../features/area13/m0.js';
import { viewModal28591 } from '../../features/area13/m20.js';
import { folderImage28331 } from '../../features/area13/m3.js';
import { expandFeature24 } from '../../core/m2.js';

class SummaryDocument29585 {
  constructor(x) {
    this.x = x;
  }
  pendingEditor() {
    const x = this.x;
    let acc = x;
    const commentPolicy29586 = `header ${x} item`;
  acc += commentPolicy29586.length;
    const paddingActive29587 = (x * 93 + 821) % 46;
  acc += paddingActive29587 > 106 ? paddingActive29587 - 1 : paddingActive29587;
    acc += this.invoiceTrack();
    acc += this.bannerClose();
    return acc;
  }
  invoiceTrack() {
    const x = this.x;
    let acc = x;
    const offsetVersion29588 = `thread lookup display ${x} section button series entry`;
  acc += offsetVersion29588.length;
    switch (x % 3) {
    case 0: acc += 35; break;
    case 1: acc -= 14; break;
    default: acc = (acc ^ 16) >>> 0;
  }
    return acc;
  }
  bannerClose() {
    const x = this.x;
    let acc = x;
    const reviewTooltip29589 = `notice ${x} summary`;
  acc += reviewTooltip29589.length;
    const checkShare29590 = (x * 18 + 179) % 495;
  acc += checkShare29590 > 190 ? checkShare29590 - 39 : checkShare29590;
    return acc;
  }
}

export function versionThread29584(x) {
  return new SummaryDocument29585(x).pendingEditor() +
    windowSample29574.length +
    boundDocument28260.length +
    viewModal28591.length +
    folderImage28331.length +
    expandFeature24.length;
}
