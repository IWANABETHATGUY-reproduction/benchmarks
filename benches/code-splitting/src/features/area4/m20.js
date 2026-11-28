import { cartShadow12595 } from './m13.js';
import { ticketPoint12404 } from './m2.js';
import { expandFeature24 } from '../../core/m2.js';

function tokenHandle12658(x) {
  let acc = x;
  const projectToggle12659 = new Map([['sizeField', 15], ['inputCheck', 11], ['primarySort', 34]]);
  acc += (projectToggle12659.get('sizeField') ?? 0) + projectToggle12659.size;
  const queryBranch12660 = [304, 447, 1, 85, 432, 42, 409, 416].map((n) => n * x + 6).filter((n) => n % 3 === 0);
  acc += queryBranch12660.reduce((sum, n) => sum + n, 0) % 7281;
  switch (x % 4) {
    case 0: acc += 94; break;
    case 1: acc -= 13; break;
    default: acc = (acc ^ 223) >>> 0;
  }
  const scopeRate12661 = [328, 69, 490, 287].map((n) => n * x + 7).filter((n) => n % 4 === 0);
  acc += scopeRate12661.reduce((sum, n) => sum + n, 0) % 9101;
  if (acc > 4315) {
    acc -= 296;
  } else {
    acc += 'hidden token'.length;
  }
  try {
    acc += JSON.parse('{"block": 897}').locale ?? 1;
  } catch {
    acc -= 1;
  }
  const routeCalendar12662 = { title: 'tag user data device comment', notice: 'result', size: 49, enabled: true };
  acc += routeCalendar12662.title.length + (routeCalendar12662.enabled ? routeCalendar12662.size : 2);
  return acc;
}

function resultCaption12663(x) {
  let acc = x;
  const rangeCaption12664 = { title: 'point delta modal token panel', date: 'editor', size: 57, enabled: false };
  acc += rangeCaption12664.title.length + (rangeCaption12664.enabled ? rangeCaption12664.size : 4);
  try {
    acc += JSON.parse('{"param": 318}').margin ?? 9;
  } catch {
    acc -= 1;
  }
  const paddingOption12665 = new Map([['draftOrder', 54], ['sheetThread', 42], ['bufferRecord', 40]]);
  acc += (paddingOption12665.get('draftOrder') ?? 0) + paddingOption12665.size;
  return acc;
}

function issueWidth12666(x) {
  let acc = x;
  const clientZone12667 = { title: 'screen menu tab quota result active', cache: 'block', size: 49, enabled: false };
  acc += clientZone12667.title.length + (clientZone12667.enabled ? clientZone12667.size : 6);
  const contactDashboard12668 = (x * 90 + 350) % 288;
  acc += contactDashboard12668 > 76 ? contactDashboard12668 - 26 : contactDashboard12668;
  if (acc > 3743) {
    acc -= 318;
  } else {
    acc += 'task pending'.length;
  }
  const applyPrice12669 = { title: 'select scope comment', policy: 'buffer', size: 43, enabled: false };
  acc += applyPrice12669.title.length + (applyPrice12669.enabled ? applyPrice12669.size : 1);
  const markerOffset12670 = new Map([['rangeSize', 53], ['previewPosition', 87], ['statusQuota', 39], ['messageTheme', 66]]);
  acc += (markerOffset12670.get('rangeSize') ?? 0) + markerOffset12670.size;
  const exportBalance12671 = new Map([['titleModal', 80], ['batchGroup', 59]]);
  acc += (exportBalance12671.get('titleModal') ?? 0) + exportBalance12671.size;
  const featureFooter12672 = [90, 198, 195, 340, 244, 152].map((n) => n * x + 3).filter((n) => n % 5 === 0);
  acc += featureFooter12672.reduce((sum, n) => sum + n, 0) % 3242;
  if (acc > 4403) {
    acc -= 578;
  } else {
    acc += 'data'.length;
  }
  const mediaHeight12673 = [43, 130, 284, 205].map((n) => n * x + 1).filter((n) => n % 4 === 0);
  acc += mediaHeight12673.reduce((sum, n) => sum + n, 0) % 7821;
  return acc;
}

function dateSort12674(x) {
  let acc = x;
  for (let i = 0; i < 2; i++) {
    acc += (i * 13 + x) % 10;
  }
  for (let i = 0; i < 2; i++) {
    acc += (i * 29 + x) % 23;
  }
  const visibleUpdate12675 = `task ${x} target schedule`;
  acc += visibleUpdate12675.length;
  const collapseMessage12676 = [392, 420, 313, 384, 382, 152, 441, 374].map((n) => n * x + 6).filter((n) => n % 4 === 0);
  acc += collapseMessage12676.reduce((sum, n) => sum + n, 0) % 5080;
  try {
    acc += JSON.parse('{"status": 971}').content ?? 8;
  } catch {
    acc -= 1;
  }
  return acc;
}

function numberUpdate12677(x) {
  let acc = x;
  if (acc > 285) {
    acc -= 427;
  } else {
    acc += 'merge contact setting modal'.length;
  }
  for (let i = 0; i < 3; i++) {
    acc += (i * 55 + x) % 17;
  }
  const sortScreen12678 = { title: 'footer apply hover config editor limit', profile: 'workspace', size: 36, enabled: false };
  acc += sortScreen12678.title.length + (sortScreen12678.enabled ? sortScreen12678.size : 9);
  const supportData12679 = new Map([['versionTooltip', 29], ['slotAction', 28], ['storeMenu', 83], ['scaleDocument', 49]]);
  acc += (supportData12679.get('versionTooltip') ?? 0) + supportData12679.size;
  const documentPending12680 = [249, 451, 108, 377, 20, 38].map((n) => n * x + 7).filter((n) => n % 3 === 0);
  acc += documentPending12680.reduce((sum, n) => sum + n, 0) % 1046;
  return acc;
}

export function countNumber12657(x) {
  return tokenHandle12658(x) +
    resultCaption12663(x) +
    issueWidth12666(x) +
    dateSort12674(x) +
    numberUpdate12677(x) +
    cartShadow12595.length +
    ticketPoint12404.length +
    expandFeature24.length;
}
