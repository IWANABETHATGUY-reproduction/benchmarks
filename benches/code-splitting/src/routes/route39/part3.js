import { sourceScreen11475 } from './part4.js';
import { documentLink10783 } from '../../features/area3/m12.js';
import { rateTrack10698 } from '../../features/area3/m6.js';
import { confirmBatch10578 } from '../../features/area3/m0.js';

function chartEvent11483(x) {
  let acc = x;
  const configScreen11484 = new Map([['widthStyle', 63], ['modelStream', 96]]);
  acc += (configScreen11484.get('widthStyle') ?? 0) + configScreen11484.size;
  const planMerge11485 = [187, 154, 382, 229, 346, 316].map((n) => n * x + 3).filter((n) => n % 5 === 0);
  acc += planMerge11485.reduce((sum, n) => sum + n, 0) % 9997;
  if (acc > 2393) {
    acc -= 453;
  } else {
    acc += 'quota cart profile'.length;
  }
  const fieldList11486 = `score ${x} index size`;
  acc += fieldList11486.length;
  const marginDashboard11487 = (x * 9 + 594) % 339;
  acc += marginDashboard11487 > 25 ? marginDashboard11487 - 28 : marginDashboard11487;
  return acc;
}

function monthModel11488(x) {
  let acc = x;
  const scopeStore11489 = (x * 70 + 506) % 263;
  acc += scopeStore11489 > 95 ? scopeStore11489 - 10 : scopeStore11489;
  if (acc > 2908) {
    acc -= 384;
  } else {
    acc += 'region action target'.length;
  }
  for (let i = 0; i < 2; i++) {
    acc += (i * 4 + x) % 16;
  }
  const themeLayout11490 = new Map([['parentBound', 28], ['supportFolder', 66], ['dialogRange', 30], ['featureHeader', 16]]);
  acc += (themeLayout11490.get('parentBound') ?? 0) + themeLayout11490.size;
  return acc;
}

class StepToggle11491 {
  constructor(x) {
    this.x = x;
  }
  historyClose() {
    const x = this.x;
    let acc = x;
    const collapseApply11492 = new Map([['loaderBatch', 34], ['optionPolicy', 30], ['chartPreview', 27], ['trackScreen', 56], ['loaderRecord', 82]]);
  acc += (collapseApply11492.get('loaderBatch') ?? 0) + collapseApply11492.size;
    acc += this.anchorRole();
    acc += this.branchExport();
    return acc;
  }
  anchorRole() {
    const x = this.x;
    let acc = x;
    const modalWorkspace11493 = [415, 371, 99, 168, 140].map((n) => n * x + 1).filter((n) => n % 4 === 0);
  acc += modalWorkspace11493.reduce((sum, n) => sum + n, 0) % 2235;
    return acc;
  }
  branchExport() {
    const x = this.x;
    let acc = x;
    switch (x % 5) {
    case 0: acc += 28; break;
    case 1: acc -= 74; break;
    default: acc = (acc ^ 161) >>> 0;
  }
    return acc;
  }
}

export function anchorTrack11482(x) {
  return chartEvent11483(x) +
    monthModel11488(x) +
    new StepToggle11491(x).historyClose() +
    sourceScreen11475.length +
    documentLink10783.length +
    rateTrack10698.length +
    confirmBatch10578.length;
}
