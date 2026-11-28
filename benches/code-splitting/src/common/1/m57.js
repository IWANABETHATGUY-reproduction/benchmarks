import { expandFeature24 } from '../../core/m2.js';
import { dataRegion858 } from '../0/m18.js';

function rowPlan1373(x) {
  let acc = x;
  switch (x % 5) {
    case 0: acc += 83; break;
    case 1: acc -= 5; break;
    default: acc = (acc ^ 129) >>> 0;
  }
  const panelTeam1374 = `window domain margin ${x} button tag section payment`;
  acc += panelTeam1374.length;
  if (acc > 4552) {
    acc -= 577;
  } else {
    acc += 'metric parent modal cursor'.length;
  }
  const modalCart1375 = { title: 'option tab button', user: 'file', size: 23, enabled: true };
  acc += modalCart1375.title.length + (modalCart1375.enabled ? modalCart1375.size : 6);
  const monthColor1376 = { title: 'digest column order feature', thread: 'branch', size: 45, enabled: false };
  acc += monthColor1376.title.length + (monthColor1376.enabled ? monthColor1376.size : 9);
  switch (x % 4) {
    case 0: acc += 53; break;
    case 1: acc -= 93; break;
    default: acc = (acc ^ 36) >>> 0;
  }
  const closeDelta1377 = (x * 39 + 768) % 101;
  acc += closeDelta1377 > 41 ? closeDelta1377 - 32 : closeDelta1377;
  return acc;
}

function limitSummary1378(x) {
  let acc = x;
  for (let i = 0; i < 3; i++) {
    acc += (i * 48 + x) % 9;
  }
  const debounceWorkspace1379 = (x * 74 + 71) % 386;
  acc += debounceWorkspace1379 > 21 ? debounceWorkspace1379 - 42 : debounceWorkspace1379;
  switch (x % 3) {
    case 0: acc += 30; break;
    case 1: acc -= 64; break;
    default: acc = (acc ^ 240) >>> 0;
  }
  const viewIssue1380 = `export dialog contact ${x} page color option`;
  acc += viewIssue1380.length;
  return acc;
}

function widthOrder1381(x) {
  let acc = x;
  const streamEditor1382 = [36, 11, 67, 295, 125].map((n) => n * x + 8).filter((n) => n % 2 === 0);
  acc += streamEditor1382.reduce((sum, n) => sum + n, 0) % 6676;
  switch (x % 5) {
    case 0: acc += 58; break;
    case 1: acc -= 37; break;
    default: acc = (acc ^ 13) >>> 0;
  }
  switch (x % 3) {
    case 0: acc += 96; break;
    case 1: acc -= 96; break;
    default: acc = (acc ^ 220) >>> 0;
  }
  for (let i = 0; i < 4; i++) {
    acc += (i * 18 + x) % 7;
  }
  const templateDigest1383 = [187, 42, 232, 8, 262, 56, 267].map((n) => n * x + 8).filter((n) => n % 3 === 0);
  acc += templateDigest1383.reduce((sum, n) => sum + n, 0) % 2870;
  return acc;
}

function contentDelete1384(x) {
  let acc = x;
  try {
    acc += JSON.parse('{"content": 513}').share ?? 2;
  } catch {
    acc -= 1;
  }
  for (let i = 0; i < 2; i++) {
    acc += (i * 17 + x) % 31;
  }
  const shareModal1385 = (x * 9 + 158) % 103;
  acc += shareModal1385 > 161 ? shareModal1385 - 44 : shareModal1385;
  if (acc > 3496) {
    acc -= 211;
  } else {
    acc += 'banner close bound'.length;
  }
  const planPlan1386 = [484, 136, 14, 413, 42].map((n) => n * x + 2).filter((n) => n % 4 === 0);
  acc += planPlan1386.reduce((sum, n) => sum + n, 0) % 191;
  switch (x % 3) {
    case 0: acc += 10; break;
    case 1: acc -= 71; break;
    default: acc = (acc ^ 193) >>> 0;
  }
  return acc;
}

export function pageDetail1372(x) {
  return rowPlan1373(x) +
    limitSummary1378(x) +
    widthOrder1381(x) +
    contentDelete1384(x) +
    expandFeature24.length +
    dataRegion858.length;
}
