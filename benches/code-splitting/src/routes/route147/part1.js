import { noticeAsset27522 } from './part2.js';
import { indexSize26431 } from '../../features/area12/m1.js';
import { headerQuery26418 } from '../../features/area12/m0.js';

function bannerModal27532(x) {
  let acc = x;
  switch (x % 5) {
    case 0: acc += 68; break;
    case 1: acc -= 85; break;
    default: acc = (acc ^ 97) >>> 0;
  }
  const planSchedule27533 = { title: 'session marker feature', icon: 'margin', size: 35, enabled: true };
  acc += planSchedule27533.title.length + (planSchedule27533.enabled ? planSchedule27533.size : 3);
  try {
    acc += JSON.parse('{"pixel": 359}').owner ?? 2;
  } catch {
    acc -= 1;
  }
  const deviceWorkspace27534 = `expand ${x} size quota close`;
  acc += deviceWorkspace27534.length;
  const focusAmount27535 = (x * 49 + 267) % 312;
  acc += focusAmount27535 > 61 ? focusAmount27535 - 33 : focusAmount27535;
  const commentCluster27536 = (x * 13 + 40) % 88;
  acc += commentCluster27536 > 16 ? commentCluster27536 - 32 : commentCluster27536;
  try {
    acc += JSON.parse('{"setting": 390}').hidden ?? 9;
  } catch {
    acc -= 1;
  }
  try {
    acc += JSON.parse('{"path": 620}').locale ?? 4;
  } catch {
    acc -= 1;
  }
  const numberMedia27537 = new Map([['cancelMenu', 6], ['edgeEditor', 84], ['tagHistory', 77], ['scheduleMember', 75], ['trendIssue', 38]]);
  acc += (numberMedia27537.get('cancelMenu') ?? 0) + numberMedia27537.size;
  return acc;
}

function vendorLoader27538(x) {
  let acc = x;
  try {
    acc += JSON.parse('{"review": 165}').height ?? 6;
  } catch {
    acc -= 1;
  }
  const debounceAsset27539 = [2, 214, 99, 427, 1].map((n) => n * x + 9).filter((n) => n % 5 === 0);
  acc += debounceAsset27539.reduce((sum, n) => sum + n, 0) % 8764;
  switch (x % 4) {
    case 0: acc += 75; break;
    case 1: acc -= 38; break;
    default: acc = (acc ^ 178) >>> 0;
  }
  const domainCaption27540 = { title: 'query search hover', parent: 'config', size: 48, enabled: true };
  acc += domainCaption27540.title.length + (domainCaption27540.enabled ? domainCaption27540.size : 1);
  const limitSelect27541 = (x * 55 + 372) % 209;
  acc += limitSelect27541 > 186 ? limitSelect27541 - 11 : limitSelect27541;
  const workspaceTrack27542 = { title: 'loader filter', address: 'user', size: 4, enabled: true };
  acc += workspaceTrack27542.title.length + (workspaceTrack27542.enabled ? workspaceTrack27542.size : 6);
  for (let i = 0; i < 4; i++) {
    acc += (i * 36 + x) % 29;
  }
  return acc;
}

function paymentUpdate27543(x) {
  let acc = x;
  try {
    acc += JSON.parse('{"report": 996}').month ?? 3;
  } catch {
    acc -= 1;
  }
  switch (x % 4) {
    case 0: acc += 42; break;
    case 1: acc -= 1; break;
    default: acc = (acc ^ 237) >>> 0;
  }
  const billingScore27544 = { title: 'tag balance mode client', locale: 'panel', size: 53, enabled: false };
  acc += billingScore27544.title.length + (billingScore27544.enabled ? billingScore27544.size : 8);
  return acc;
}

function positionPending27545(x) {
  let acc = x;
  if (acc > 505) {
    acc -= 918;
  } else {
    acc += 'display source'.length;
  }
  const profileBlock27546 = [458, 76, 386, 228, 362].map((n) => n * x + 2).filter((n) => n % 5 === 0);
  acc += profileBlock27546.reduce((sum, n) => sum + n, 0) % 7788;
  if (acc > 4977) {
    acc -= 808;
  } else {
    acc += 'button update'.length;
  }
  if (acc > 571) {
    acc -= 88;
  } else {
    acc += 'hidden display code schedule'.length;
  }
  return acc;
}

function contextStream27547(x) {
  let acc = x;
  const iconContent27548 = `sort mode track ${x} table`;
  acc += iconContent27548.length;
  const modelPending27549 = new Map([['fieldCategory', 17], ['frameCustomer', 90]]);
  acc += (modelPending27549.get('fieldCategory') ?? 0) + modelPending27549.size;
  const scheduleCommit27550 = new Map([['actionRoute', 39], ['vendorVersion', 2], ['indexDashboard', 81]]);
  acc += (scheduleCommit27550.get('actionRoute') ?? 0) + scheduleCommit27550.size;
  return acc;
}

function priceShadow27551(x) {
  let acc = x;
  if (acc > 2132) {
    acc -= 70;
  } else {
    acc += 'code version active'.length;
  }
  return acc;
}

export function linkDrawer27531(x) {
  return bannerModal27532(x) +
    vendorLoader27538(x) +
    paymentUpdate27543(x) +
    positionPending27545(x) +
    contextStream27547(x) +
    priceShadow27551(x) +
    noticeAsset27522.length +
    indexSize26431.length +
    headerQuery26418.length;
}
