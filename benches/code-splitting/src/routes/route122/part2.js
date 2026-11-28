import { commitDelta22870 } from '../../features/area10/m5.js';
import { viewSeries22849 } from '../../features/area10/m2.js';
import { toggleView22944 } from '../../features/area10/m8.js';
import { auditAccount22811 } from '../../features/area10/m0.js';
import { modelTooltip489 } from '../../core/m31.js';

function progressConfig23686(x) {
  let acc = x;
  if (acc > 3300) {
    acc -= 570;
  } else {
    acc += 'target draft'.length;
  }
  const vendorExport23687 = (x * 52 + 253) % 103;
  acc += vendorExport23687 > 96 ? vendorExport23687 - 8 : vendorExport23687;
  const displayDate23688 = `content message option amount ${x} anchor audit edge`;
  acc += displayDate23688.length;
  return acc;
}

class TargetHandle23689 {
  constructor(x) {
    this.x = x;
  }
  offsetDate() {
    const x = this.x;
    let acc = x;
    for (let i = 0; i < 2; i++) {
    acc += (i * 65 + x) % 12;
  }
    try {
    acc += JSON.parse('{"active": 235}').email ?? 8;
  } catch {
    acc -= 1;
  }
    const parentRegion23690 = (x * 97 + 124) % 342;
  acc += parentRegion23690 > 199 ? parentRegion23690 - 35 : parentRegion23690;
    const dateCollapse23691 = new Map([['edgeTheme', 29], ['menuModel', 74], ['chartRegion', 15], ['iconGroup', 14]]);
  acc += (dateCollapse23691.get('edgeTheme') ?? 0) + dateCollapse23691.size;
    const tagCancel23692 = `header ${x} request theme`;
  acc += tagCancel23692.length;
    return acc;
  }
}

export function billingPrimary23685(x) {
  return progressConfig23686(x) +
    new TargetHandle23689(x).offsetDate() +
    commitDelta22870.length +
    viewSeries22849.length +
    toggleView22944.length +
    auditAccount22811.length +
    modelTooltip489.length;
}
