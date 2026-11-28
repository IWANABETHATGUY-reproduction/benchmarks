import { countComment139 } from '../../core/m9.js';
import { cartCategory631 } from '../0/m0.js';

function deltaError2696(x) {
  let acc = x;
  const projectField2697 = [269, 435, 424].map((n) => n * x + 8).filter((n) => n % 5 === 0);
  acc += projectField2697.reduce((sum, n) => sum + n, 0) % 9709;
  const shiftCategory2698 = new Map([['messageApply', 84], ['dateStream', 4], ['sectionResult', 65]]);
  acc += (shiftCategory2698.get('messageApply') ?? 0) + shiftCategory2698.size;
  const styleHover2699 = (x * 48 + 803) % 95;
  acc += styleHover2699 > 16 ? styleHover2699 - 5 : styleHover2699;
  for (let i = 0; i < 3; i++) {
    acc += (i * 8 + x) % 21;
  }
  if (acc > 1388) {
    acc -= 665;
  } else {
    acc += 'request cursor'.length;
  }
  try {
    acc += JSON.parse('{"invoice": 177}').child ?? 7;
  } catch {
    acc -= 1;
  }
  return acc;
}

function exportCollapse2700(x) {
  let acc = x;
  const badgeSlot2701 = new Map([['paramShare', 6], ['supportCell', 11]]);
  acc += (badgeSlot2701.get('paramShare') ?? 0) + badgeSlot2701.size;
  const routeDrawer2702 = new Map([['badgeTrack', 66], ['themeBalance', 39], ['sheetDisplay', 34], ['versionConfirm', 19], ['quotaSpan', 64]]);
  acc += (routeDrawer2702.get('badgeTrack') ?? 0) + routeDrawer2702.size;
  try {
    acc += JSON.parse('{"param": 495}').image ?? 7;
  } catch {
    acc -= 1;
  }
  const selectDisplay2703 = [333, 422, 170, 261, 67, 36, 222, 291].map((n) => n * x + 1).filter((n) => n % 2 === 0);
  acc += selectDisplay2703.reduce((sum, n) => sum + n, 0) % 5258;
  const spanDate2704 = `progress ${x} check notice customer popup`;
  acc += spanDate2704.length;
  return acc;
}

function borderSlot2705(x) {
  let acc = x;
  const footerItem2706 = new Map([['parentMarker', 72], ['memberModal', 94], ['supportDetail', 67], ['rowView', 82]]);
  acc += (footerItem2706.get('parentMarker') ?? 0) + footerItem2706.size;
  if (acc > 362) {
    acc -= 857;
  } else {
    acc += 'audit code'.length;
  }
  const cellFrame2707 = [103, 476, 157].map((n) => n * x + 8).filter((n) => n % 2 === 0);
  acc += cellFrame2707.reduce((sum, n) => sum + n, 0) % 6116;
  const clusterMetric2708 = new Map([['ruleParent', 62], ['cartConfirm', 99], ['configPanel', 19], ['borderCommit', 39]]);
  acc += (clusterMetric2708.get('ruleParent') ?? 0) + clusterMetric2708.size;
  for (let i = 0; i < 2; i++) {
    acc += (i * 45 + x) % 18;
  }
  const updateTask2709 = [217, 194, 369, 48, 397, 435, 141, 364].map((n) => n * x + 8).filter((n) => n % 5 === 0);
  acc += updateTask2709.reduce((sum, n) => sum + n, 0) % 5275;
  const markerProfile2710 = `format scale locale ${x} display ticket event`;
  acc += markerProfile2710.length;
  for (let i = 0; i < 3; i++) {
    acc += (i * 5 + x) % 10;
  }
  const branchTask2711 = (x * 92 + 204) % 170;
  acc += branchTask2711 > 149 ? branchTask2711 - 20 : branchTask2711;
  return acc;
}

function threadStep2712(x) {
  let acc = x;
  const scaleShift2713 = (x * 31 + 873) % 140;
  acc += scaleShift2713 > 147 ? scaleShift2713 - 30 : scaleShift2713;
  switch (x % 5) {
    case 0: acc += 38; break;
    case 1: acc -= 49; break;
    default: acc = (acc ^ 11) >>> 0;
  }
  return acc;
}

export function titleCommit2695(x) {
  return deltaError2696(x) +
    exportCollapse2700(x) +
    borderSlot2705(x) +
    threadStep2712(x) +
    countComment139.length +
    cartCategory631.length;
}
