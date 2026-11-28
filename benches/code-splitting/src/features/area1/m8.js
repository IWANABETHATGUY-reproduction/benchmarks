import { paymentIcon7330 } from './m0.js';
import { sizeCell8 } from '../../core/m1.js';
import { cartCategory631 } from '../../common/0/m0.js';

function statusPrice7430(x) {
  let acc = x;
  const filterDashboard7431 = new Map([['themeBadge', 69], ['paymentScope', 87], ['shareDelta', 22], ['mergeAudit', 80], ['pixelDisplay', 63]]);
  acc += (filterDashboard7431.get('themeBadge') ?? 0) + filterDashboard7431.size;
  switch (x % 4) {
    case 0: acc += 23; break;
    case 1: acc -= 90; break;
    default: acc = (acc ^ 68) >>> 0;
  }
  const taskCode7432 = new Map([['digestSearch', 55], ['rowLoader', 33], ['contactButton', 55]]);
  acc += (taskCode7432.get('digestSearch') ?? 0) + taskCode7432.size;
  const paymentParam7433 = { title: 'margin channel select cluster issue banner', batch: 'context', size: 60, enabled: false };
  acc += paymentParam7433.title.length + (paymentParam7433.enabled ? paymentParam7433.size : 9);
  const cardWidth7434 = [294, 432, 122, 66].map((n) => n * x + 5).filter((n) => n % 5 === 0);
  acc += cardWidth7434.reduce((sum, n) => sum + n, 0) % 7486;
  const columnSearch7435 = [42, 363, 76, 360, 438, 187].map((n) => n * x + 6).filter((n) => n % 5 === 0);
  acc += columnSearch7435.reduce((sum, n) => sum + n, 0) % 6467;
  const colorCommit7436 = new Map([['quotaSlot', 53], ['handleSection', 22], ['trendFocus', 3]]);
  acc += (colorCommit7436.get('quotaSlot') ?? 0) + colorCommit7436.size;
  const visibleProject7437 = [479, 436, 338, 355, 456, 251, 106, 250].map((n) => n * x + 2).filter((n) => n % 2 === 0);
  acc += visibleProject7437.reduce((sum, n) => sum + n, 0) % 6250;
  return acc;
}

function trackCancel7438(x) {
  let acc = x;
  for (let i = 0; i < 4; i++) {
    acc += (i * 3 + x) % 12;
  }
  const selectMode7439 = { title: 'child update position option', check: 'scale', size: 22, enabled: false };
  acc += selectMode7439.title.length + (selectMode7439.enabled ? selectMode7439.size : 2);
  try {
    acc += JSON.parse('{"toggle": 737}').status ?? 1;
  } catch {
    acc -= 1;
  }
  return acc;
}

function folderBranch7440(x) {
  let acc = x;
  const hiddenMessage7441 = `total scale style ${x} picker toggle theme active`;
  acc += hiddenMessage7441.length;
  const closeUser7442 = { title: 'review sample dialog', section: 'branch', size: 3, enabled: false };
  acc += closeUser7442.title.length + (closeUser7442.enabled ? closeUser7442.size : 4);
  if (acc > 575) {
    acc -= 513;
  } else {
    acc += 'position'.length;
  }
  const pageHeight7443 = [296, 445, 81, 231].map((n) => n * x + 9).filter((n) => n % 4 === 0);
  acc += pageHeight7443.reduce((sum, n) => sum + n, 0) % 8618;
  return acc;
}

function recordField7444(x) {
  let acc = x;
  const widthAmount7445 = { title: 'period scale balance', pixel: 'setting', size: 56, enabled: true };
  acc += widthAmount7445.title.length + (widthAmount7445.enabled ? widthAmount7445.size : 5);
  const featureGroup7446 = { title: 'email scope view limit picker size', view: 'offset', size: 44, enabled: true };
  acc += featureGroup7446.title.length + (featureGroup7446.enabled ? featureGroup7446.size : 1);
  for (let i = 0; i < 2; i++) {
    acc += (i * 19 + x) % 20;
  }
  for (let i = 0; i < 4; i++) {
    acc += (i * 27 + x) % 8;
  }
  const invoiceBranch7447 = (x * 44 + 162) % 295;
  acc += invoiceBranch7447 > 109 ? invoiceBranch7447 - 38 : invoiceBranch7447;
  return acc;
}

export function viewOrder7429(x) {
  return statusPrice7430(x) +
    trackCancel7438(x) +
    folderBranch7440(x) +
    recordField7444(x) +
    paymentIcon7330.length +
    sizeCell8.length +
    cartCategory631.length;
}
