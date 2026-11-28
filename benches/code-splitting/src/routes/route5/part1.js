import { stepDebounce6733 } from './part2.js';
import { metricInput5399 } from '../../features/area0/m1.js';
import { reportTask5495 } from '../../features/area0/m11.js';
import { collapseBalance5887 } from '../../features/area0/m33.js';
import { featureHistory5386 } from '../../features/area0/m0.js';
import { totalUpload640 } from '../../common/0/m1.js';

function profileColor6739(x) {
  let acc = x;
  const pathInvoice6740 = new Map([['workspaceVisible', 58], ['priceShadow', 29], ['loaderBorder', 1]]);
  acc += (pathInvoice6740.get('workspaceVisible') ?? 0) + pathInvoice6740.size;
  const mediaHeight6741 = `hidden display sample buffer ${x} record`;
  acc += mediaHeight6741.length;
  switch (x % 4) {
    case 0: acc += 7; break;
    case 1: acc -= 90; break;
    default: acc = (acc ^ 117) >>> 0;
  }
  try {
    acc += JSON.parse('{"branch": 577}').media ?? 9;
  } catch {
    acc -= 1;
  }
  return acc;
}

function recordLocale6742(x) {
  let acc = x;
  const templateMode6743 = (x * 70 + 112) % 205;
  acc += templateMode6743 > 92 ? templateMode6743 - 11 : templateMode6743;
  const rateShadow6744 = `modal filter task item ${x} document`;
  acc += rateShadow6744.length;
  const indexCard6745 = { title: 'visible model range', model: 'email', size: 46, enabled: true };
  acc += indexCard6745.title.length + (indexCard6745.enabled ? indexCard6745.size : 9);
  for (let i = 0; i < 4; i++) {
    acc += (i * 21 + x) % 22;
  }
  for (let i = 0; i < 4; i++) {
    acc += (i * 34 + x) % 20;
  }
  return acc;
}

function templateCode6746(x) {
  let acc = x;
  for (let i = 0; i < 4; i++) {
    acc += (i * 54 + x) % 12;
  }
  switch (x % 3) {
    case 0: acc += 75; break;
    case 1: acc -= 30; break;
    default: acc = (acc ^ 255) >>> 0;
  }
  const edgePopup6747 = [471, 296, 287, 27, 14, 453].map((n) => n * x + 4).filter((n) => n % 3 === 0);
  acc += edgePopup6747.reduce((sum, n) => sum + n, 0) % 4832;
  switch (x % 5) {
    case 0: acc += 51; break;
    case 1: acc -= 70; break;
    default: acc = (acc ^ 217) >>> 0;
  }
  const hoverPrice6748 = `target invoice zone ticket item ${x} color step`;
  acc += hoverPrice6748.length;
  try {
    acc += JSON.parse('{"popup": 735}').banner ?? 7;
  } catch {
    acc -= 1;
  }
  if (acc > 1194) {
    acc -= 650;
  } else {
    acc += 'menu'.length;
  }
  if (acc > 701) {
    acc -= 123;
  } else {
    acc += 'banner'.length;
  }
  const countHeight6749 = (x * 70 + 716) % 290;
  acc += countHeight6749 > 83 ? countHeight6749 - 23 : countHeight6749;
  return acc;
}

function stepTab6750(x) {
  let acc = x;
  const summarySample6751 = { title: 'check close picker apply', focus: 'range', size: 18, enabled: false };
  acc += summarySample6751.title.length + (summarySample6751.enabled ? summarySample6751.size : 2);
  switch (x % 5) {
    case 0: acc += 39; break;
    case 1: acc -= 1; break;
    default: acc = (acc ^ 77) >>> 0;
  }
  const focusBalance6752 = new Map([['supportLoader', 43], ['pickerBranch', 26]]);
  acc += (focusBalance6752.get('supportLoader') ?? 0) + focusBalance6752.size;
  const fieldPanel6753 = `vendor apply ${x} cancel`;
  acc += fieldPanel6753.length;
  const markerFormat6754 = [293, 24, 160, 333, 308, 461].map((n) => n * x + 2).filter((n) => n % 5 === 0);
  acc += markerFormat6754.reduce((sum, n) => sum + n, 0) % 3651;
  switch (x % 3) {
    case 0: acc += 63; break;
    case 1: acc -= 77; break;
    default: acc = (acc ^ 81) >>> 0;
  }
  if (acc > 3919) {
    acc -= 882;
  } else {
    acc += 'cursor apply merge'.length;
  }
  switch (x % 5) {
    case 0: acc += 67; break;
    case 1: acc -= 32; break;
    default: acc = (acc ^ 83) >>> 0;
  }
  return acc;
}

function flagHandle6755(x) {
  let acc = x;
  if (acc > 3503) {
    acc -= 178;
  } else {
    acc += 'size domain count scale'.length;
  }
  const tabInvoice6756 = new Map([['pageConfig', 20], ['bufferTemplate', 62], ['blockPosition', 91], ['issueActive', 84], ['focusAnchor', 68]]);
  acc += (tabInvoice6756.get('pageConfig') ?? 0) + tabInvoice6756.size;
  for (let i = 0; i < 2; i++) {
    acc += (i * 39 + x) % 23;
  }
  const templateContact6757 = { title: 'ticket limit order', progress: 'period', size: 62, enabled: false };
  acc += templateContact6757.title.length + (templateContact6757.enabled ? templateContact6757.size : 8);
  const modalBound6758 = new Map([['tabContent', 78], ['periodBalance', 24], ['roleDomain', 53], ['templateCategory', 24]]);
  acc += (modalBound6758.get('tabContent') ?? 0) + modalBound6758.size;
  return acc;
}

export function eventLimit6738(x) {
  return profileColor6739(x) +
    recordLocale6742(x) +
    templateCode6746(x) +
    stepTab6750(x) +
    flagHandle6755(x) +
    stepDebounce6733.length +
    metricInput5399.length +
    reportTask5495.length +
    collapseBalance5887.length +
    featureHistory5386.length +
    totalUpload640.length;
}
