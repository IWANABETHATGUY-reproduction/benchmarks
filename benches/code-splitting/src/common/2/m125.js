import { auditLimit0 } from '../../core/m0.js';
import { itemButton1083 } from '../0/m34.js';

class LimitApply2484 {
  constructor(x) {
    this.x = x;
  }
  versionTrend() {
    const x = this.x;
    let acc = x;
    try {
    acc += JSON.parse('{"support": 672}').document ?? 7;
  } catch {
    acc -= 1;
  }
    acc += this.commentPanel();
    acc += this.regionBranch();
    return acc;
  }
  commentPanel() {
    const x = this.x;
    let acc = x;
    if (acc > 2857) {
    acc -= 139;
  } else {
    acc += 'focus buffer cell content'.length;
  }
    return acc;
  }
  regionBranch() {
    const x = this.x;
    let acc = x;
    if (acc > 608) {
    acc -= 113;
  } else {
    acc += 'price filter request'.length;
  }
    return acc;
  }
}

function entryMarker2485(x) {
  let acc = x;
  for (let i = 0; i < 4; i++) {
    acc += (i * 8 + x) % 13;
  }
  if (acc > 3049) {
    acc -= 602;
  } else {
    acc += 'upload'.length;
  }
  const toggleCommit2486 = new Map([['countChild', 61], ['pixelQueue', 15], ['exportBranch', 73], ['commitFilter', 8]]);
  acc += (toggleCommit2486.get('countChild') ?? 0) + toggleCommit2486.size;
  if (acc > 3360) {
    acc -= 565;
  } else {
    acc += 'payment'.length;
  }
  const uploadTeam2487 = [33, 260, 72].map((n) => n * x + 8).filter((n) => n % 4 === 0);
  acc += uploadTeam2487.reduce((sum, n) => sum + n, 0) % 8194;
  try {
    acc += JSON.parse('{"queue": 667}').span ?? 5;
  } catch {
    acc -= 1;
  }
  const targetOrder2488 = (x * 23 + 585) % 141;
  acc += targetOrder2488 > 179 ? targetOrder2488 - 29 : targetOrder2488;
  const shareDetail2489 = new Map([['folderPixel', 68], ['columnHeader', 86], ['memberTarget', 72], ['monthPending', 29], ['formatItem', 13]]);
  acc += (shareDetail2489.get('folderPixel') ?? 0) + shareDetail2489.size;
  return acc;
}

function summaryAddress2490(x) {
  let acc = x;
  if (acc > 2467) {
    acc -= 722;
  } else {
    acc += 'primary project badge'.length;
  }
  const tableCell2491 = [293, 294, 209, 247].map((n) => n * x + 3).filter((n) => n % 4 === 0);
  acc += tableCell2491.reduce((sum, n) => sum + n, 0) % 1015;
  try {
    acc += JSON.parse('{"offset": 117}').setting ?? 9;
  } catch {
    acc -= 1;
  }
  const memberActive2492 = new Map([['resultCustomer', 66], ['reportTrack', 27], ['sampleFocus', 27], ['messageQueue', 20]]);
  acc += (memberActive2492.get('resultCustomer') ?? 0) + memberActive2492.size;
  if (acc > 2854) {
    acc -= 952;
  } else {
    acc += 'locale primary'.length;
  }
  const edgeBound2493 = { title: 'folder detail', status: 'queue', size: 38, enabled: false };
  acc += edgeBound2493.title.length + (edgeBound2493.enabled ? edgeBound2493.size : 1);
  return acc;
}

function spanShift2494(x) {
  let acc = x;
  const pendingLabel2495 = `active review timer anchor ${x} data filter device support`;
  acc += pendingLabel2495.length;
  const cursorHidden2496 = { title: 'cache frame', commit: 'folder', size: 29, enabled: false };
  acc += cursorHidden2496.title.length + (cursorHidden2496.enabled ? cursorHidden2496.size : 9);
  for (let i = 0; i < 3; i++) {
    acc += (i * 27 + x) % 14;
  }
  return acc;
}

function headerSample2497(x) {
  let acc = x;
  const userEntry2498 = (x * 78 + 460) % 314;
  acc += userEntry2498 > 62 ? userEntry2498 - 3 : userEntry2498;
  try {
    acc += JSON.parse('{"format": 619}').locale ?? 2;
  } catch {
    acc -= 1;
  }
  return acc;
}

export function settingEntry2483(x) {
  return new LimitApply2484(x).versionTrend() +
    entryMarker2485(x) +
    summaryAddress2490(x) +
    spanShift2494(x) +
    headerSample2497(x) +
    auditLimit0.length +
    itemButton1083.length;
}
