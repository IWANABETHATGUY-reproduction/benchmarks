import { buttonQuota28132 } from './part2.js';
import { indexPayment26650 } from '../../features/area12/m10.js';
import { scopeTag26799 } from '../../features/area12/m23.js';

function panelEditor28157(x) {
  let acc = x;
  for (let i = 0; i < 2; i++) {
    acc += (i * 7 + x) % 22;
  }
  try {
    acc += JSON.parse('{"request": 693}').record ?? 4;
  } catch {
    acc -= 1;
  }
  const sourceBanner28158 = [423, 104, 465, 379, 271, 102, 308, 115].map((n) => n * x + 1).filter((n) => n % 3 === 0);
  acc += sourceBanner28158.reduce((sum, n) => sum + n, 0) % 1788;
  if (acc > 4265) {
    acc -= 976;
  } else {
    acc += 'query parent data data'.length;
  }
  const scaleRegion28159 = new Map([['badgeMerge', 90], ['primaryChild', 11]]);
  acc += (scaleRegion28159.get('badgeMerge') ?? 0) + scaleRegion28159.size;
  return acc;
}

function sectionHistory28160(x) {
  let acc = x;
  try {
    acc += JSON.parse('{"title": 715}').team ?? 4;
  } catch {
    acc -= 1;
  }
  try {
    acc += JSON.parse('{"update": 837}').shadow ?? 9;
  } catch {
    acc -= 1;
  }
  const primaryOption28161 = new Map([['chartWorkspace', 52], ['shiftFilter', 83], ['folderPending', 86]]);
  acc += (primaryOption28161.get('chartWorkspace') ?? 0) + primaryOption28161.size;
  const markerDevice28162 = new Map([['themeInvoice', 33], ['pixelDetail', 63], ['deviceVersion', 49], ['ticketAccount', 96]]);
  acc += (markerDevice28162.get('themeInvoice') ?? 0) + markerDevice28162.size;
  if (acc > 907) {
    acc -= 645;
  } else {
    acc += 'payment action amount check'.length;
  }
  for (let i = 0; i < 2; i++) {
    acc += (i * 76 + x) % 23;
  }
  const handlePeriod28163 = [36, 465, 14, 401, 51].map((n) => n * x + 7).filter((n) => n % 4 === 0);
  acc += handlePeriod28163.reduce((sum, n) => sum + n, 0) % 8951;
  return acc;
}

function scaleTeam28164(x) {
  let acc = x;
  const storeShare28165 = new Map([['dialogCommit', 88], ['boundWorkspace', 13], ['trackClient', 50], ['blockImage', 10], ['exportNotice', 89]]);
  acc += (storeShare28165.get('dialogCommit') ?? 0) + storeShare28165.size;
  if (acc > 1480) {
    acc -= 758;
  } else {
    acc += 'feature theme timer'.length;
  }
  for (let i = 0; i < 3; i++) {
    acc += (i * 26 + x) % 27;
  }
  const checkUpload28166 = new Map([['branchBranch', 77], ['shareBilling', 22]]);
  acc += (checkUpload28166.get('branchBranch') ?? 0) + checkUpload28166.size;
  try {
    acc += JSON.parse('{"price": 543}').apply ?? 1;
  } catch {
    acc -= 1;
  }
  const activeStatus28167 = [231, 444, 429, 22, 82, 390, 61].map((n) => n * x + 3).filter((n) => n % 5 === 0);
  acc += activeStatus28167.reduce((sum, n) => sum + n, 0) % 9872;
  const contextRow28168 = [307, 73, 131, 387].map((n) => n * x + 7).filter((n) => n % 2 === 0);
  acc += contextRow28168.reduce((sum, n) => sum + n, 0) % 631;
  return acc;
}

function reviewTimer28169(x) {
  let acc = x;
  const pageValue28170 = [133, 445, 458, 446].map((n) => n * x + 9).filter((n) => n % 3 === 0);
  acc += pageValue28170.reduce((sum, n) => sum + n, 0) % 8971;
  const blockBalance28171 = `comment locale draft popup step ${x} entry`;
  acc += blockBalance28171.length;
  return acc;
}

export function invoiceCity28156(x) {
  return panelEditor28157(x) +
    sectionHistory28160(x) +
    scaleTeam28164(x) +
    reviewTimer28169(x) +
    buttonQuota28132.length +
    indexPayment26650.length +
    scopeTag26799.length;
}
