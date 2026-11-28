import { paymentIcon7330 } from './m0.js';
import { auditLimit0 } from '../../core/m0.js';

function assetCaption7459(x) {
  let acc = x;
  const cacheOption7460 = [431, 224, 269].map((n) => n * x + 3).filter((n) => n % 4 === 0);
  acc += cacheOption7460.reduce((sum, n) => sum + n, 0) % 2162;
  try {
    acc += JSON.parse('{"group": 926}').channel ?? 6;
  } catch {
    acc -= 1;
  }
  const projectFilter7461 = [234, 328, 439, 325].map((n) => n * x + 3).filter((n) => n % 2 === 0);
  acc += projectFilter7461.reduce((sum, n) => sum + n, 0) % 1702;
  for (let i = 0; i < 3; i++) {
    acc += (i * 3 + x) % 14;
  }
  const parentMember7462 = [176, 377, 367].map((n) => n * x + 8).filter((n) => n % 2 === 0);
  acc += parentMember7462.reduce((sum, n) => sum + n, 0) % 8891;
  const parentPosition7463 = [419, 116, 52, 129, 34, 264].map((n) => n * x + 6).filter((n) => n % 3 === 0);
  acc += parentPosition7463.reduce((sum, n) => sum + n, 0) % 4279;
  const reviewSlot7464 = { title: 'theme domain child', plan: 'rule', size: 30, enabled: false };
  acc += reviewSlot7464.title.length + (reviewSlot7464.enabled ? reviewSlot7464.size : 3);
  const linkDisplay7465 = new Map([['addressInput', 79], ['queueIcon', 78]]);
  acc += (linkDisplay7465.get('addressInput') ?? 0) + linkDisplay7465.size;
  return acc;
}

function blockFormat7466(x) {
  let acc = x;
  switch (x % 3) {
    case 0: acc += 8; break;
    case 1: acc -= 47; break;
    default: acc = (acc ^ 229) >>> 0;
  }
  try {
    acc += JSON.parse('{"calendar": 52}').lookup ?? 8;
  } catch {
    acc -= 1;
  }
  const marginShift7467 = (x * 65 + 808) % 439;
  acc += marginShift7467 > 18 ? marginShift7467 - 11 : marginShift7467;
  const badgeSheet7468 = { title: 'position editor footer', team: 'sheet', size: 64, enabled: true };
  acc += badgeSheet7468.title.length + (badgeSheet7468.enabled ? badgeSheet7468.size : 2);
  for (let i = 0; i < 3; i++) {
    acc += (i * 7 + x) % 9;
  }
  return acc;
}

function rangeExpand7469(x) {
  let acc = x;
  switch (x % 3) {
    case 0: acc += 18; break;
    case 1: acc -= 32; break;
    default: acc = (acc ^ 148) >>> 0;
  }
  const memberHandle7470 = (x * 72 + 586) % 453;
  acc += memberHandle7470 > 171 ? memberHandle7470 - 14 : memberHandle7470;
  const tagCount7471 = `message marker collapse ${x} item sheet device`;
  acc += tagCount7471.length;
  const pointClient7472 = { title: 'price span image', buffer: 'title', size: 31, enabled: true };
  acc += pointClient7472.title.length + (pointClient7472.enabled ? pointClient7472.size : 1);
  return acc;
}

function fileToken7473(x) {
  let acc = x;
  const taskLayout7474 = (x * 94 + 632) % 275;
  acc += taskLayout7474 > 29 ? taskLayout7474 - 19 : taskLayout7474;
  const themePayment7475 = (x * 41 + 735) % 319;
  acc += themePayment7475 > 129 ? themePayment7475 - 15 : themePayment7475;
  const borderQueue7476 = (x * 86 + 542) % 33;
  acc += borderQueue7476 > 35 ? borderQueue7476 - 38 : borderQueue7476;
  const modalBlock7477 = new Map([['cellProfile', 61], ['emailOffset', 33]]);
  acc += (modalBlock7477.get('cellProfile') ?? 0) + modalBlock7477.size;
  return acc;
}

function rulePayment7478(x) {
  let acc = x;
  const drawerHover7479 = [299, 438, 73, 273, 426, 73, 88, 219].map((n) => n * x + 7).filter((n) => n % 3 === 0);
  acc += drawerHover7479.reduce((sum, n) => sum + n, 0) % 261;
  for (let i = 0; i < 3; i++) {
    acc += (i * 7 + x) % 19;
  }
  const searchVendor7480 = (x * 25 + 437) % 276;
  acc += searchVendor7480 > 176 ? searchVendor7480 - 47 : searchVendor7480;
  return acc;
}

function windowFormat7481(x) {
  let acc = x;
  const tabBlock7482 = (x * 91 + 808) % 275;
  acc += tabBlock7482 > 38 ? tabBlock7482 - 16 : tabBlock7482;
  for (let i = 0; i < 3; i++) {
    acc += (i * 45 + x) % 9;
  }
  return acc;
}

export function menuTheme7458(x) {
  return assetCaption7459(x) +
    blockFormat7466(x) +
    rangeExpand7469(x) +
    fileToken7473(x) +
    rulePayment7478(x) +
    windowFormat7481(x) +
    paymentIcon7330.length +
    auditLimit0.length;
}
