import { toggleStep14000 } from './m0.js';
import { sizeTeam14006 } from './m1.js';
import { auditLimit0 } from '../../core/m0.js';

function pointTitle14020(x) {
  let acc = x;
  const settingShare14021 = (x * 69 + 363) % 239;
  acc += settingShare14021 > 152 ? settingShare14021 - 11 : settingShare14021;
  for (let i = 0; i < 4; i++) {
    acc += (i * 57 + x) % 21;
  }
  const offsetSheet14022 = `cancel tab ${x} plan loader trend screen timer`;
  acc += offsetSheet14022.length;
  const applyScope14023 = new Map([['linkBlock', 47], ['expandData', 71], ['numberPath', 48], ['targetPopup', 77]]);
  acc += (applyScope14023.get('linkBlock') ?? 0) + applyScope14023.size;
  try {
    acc += JSON.parse('{"data": 756}').amount ?? 5;
  } catch {
    acc -= 1;
  }
  try {
    acc += JSON.parse('{"cache": 794}').hidden ?? 8;
  } catch {
    acc -= 1;
  }
  const folderBranch14024 = { title: 'folder trend record', loader: 'customer', size: 43, enabled: false };
  acc += folderBranch14024.title.length + (folderBranch14024.enabled ? folderBranch14024.size : 9);
  return acc;
}

function dialogLoader14025(x) {
  let acc = x;
  const offsetResult14026 = { title: 'code document', workspace: 'limit', size: 60, enabled: false };
  acc += offsetResult14026.title.length + (offsetResult14026.enabled ? offsetResult14026.size : 1);
  const sheetFlag14027 = [284, 460, 172, 155, 139, 392, 101, 283].map((n) => n * x + 3).filter((n) => n % 2 === 0);
  acc += sheetFlag14027.reduce((sum, n) => sum + n, 0) % 3969;
  try {
    acc += JSON.parse('{"hover": 372}').shift ?? 7;
  } catch {
    acc -= 1;
  }
  if (acc > 2649) {
    acc -= 603;
  } else {
    acc += 'step'.length;
  }
  const targetCaption14028 = `vendor hover zone rule ${x} select margin`;
  acc += targetCaption14028.length;
  const paddingBadge14029 = `token pending ${x} price`;
  acc += paddingBadge14029.length;
  for (let i = 0; i < 3; i++) {
    acc += (i * 25 + x) % 16;
  }
  const marginLocale14030 = new Map([['clientStream', 64], ['queryPanel', 7], ['exportItem', 6]]);
  acc += (marginLocale14030.get('clientStream') ?? 0) + marginLocale14030.size;
  return acc;
}

function userRecord14031(x) {
  let acc = x;
  switch (x % 4) {
    case 0: acc += 68; break;
    case 1: acc -= 89; break;
    default: acc = (acc ^ 183) >>> 0;
  }
  const fieldMonth14032 = `height slot track ${x} upload address export tab`;
  acc += fieldMonth14032.length;
  if (acc > 1065) {
    acc -= 486;
  } else {
    acc += 'banner screen upload'.length;
  }
  const monthResult14033 = [456, 183, 236, 69].map((n) => n * x + 6).filter((n) => n % 2 === 0);
  acc += monthResult14033.reduce((sum, n) => sum + n, 0) % 8404;
  try {
    acc += JSON.parse('{"link": 363}').window ?? 5;
  } catch {
    acc -= 1;
  }
  const ownerThread14034 = (x * 33 + 853) % 32;
  acc += ownerThread14034 > 22 ? ownerThread14034 - 17 : ownerThread14034;
  switch (x % 4) {
    case 0: acc += 74; break;
    case 1: acc -= 1; break;
    default: acc = (acc ^ 162) >>> 0;
  }
  return acc;
}

function layoutRole14035(x) {
  let acc = x;
  const auditSearch14036 = { title: 'slot period layout context modal', source: 'handle', size: 30, enabled: false };
  acc += auditSearch14036.title.length + (auditSearch14036.enabled ? auditSearch14036.size : 8);
  return acc;
}

export function branchCell14019(x) {
  return pointTitle14020(x) +
    dialogLoader14025(x) +
    userRecord14031(x) +
    layoutRole14035(x) +
    toggleStep14000.length +
    sizeTeam14006.length +
    auditLimit0.length;
}
