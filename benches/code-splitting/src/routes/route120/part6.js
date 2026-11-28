import { contentTarget23521 } from './part7.js';
import { searchNotice22856 } from '../../features/area10/m3.js';
import { toggleVisible23033 } from '../../features/area10/m14.js';
import { auditAccount22811 } from '../../features/area10/m0.js';

function optionRow23538(x) {
  let acc = x;
  if (acc > 4025) {
    acc -= 496;
  } else {
    acc += 'price range caption update'.length;
  }
  const applyBorder23539 = new Map([['applyEdge', 26], ['handleAddress', 78], ['deviceDrawer', 34], ['userFile', 77]]);
  acc += (applyBorder23539.get('applyEdge') ?? 0) + applyBorder23539.size;
  for (let i = 0; i < 2; i++) {
    acc += (i * 47 + x) % 19;
  }
  const ownerSeries23540 = `layout review pending ${x} audit`;
  acc += ownerSeries23540.length;
  const optionParam23541 = [394, 375, 320, 396, 104, 435, 217].map((n) => n * x + 4).filter((n) => n % 4 === 0);
  acc += optionParam23541.reduce((sum, n) => sum + n, 0) % 2315;
  if (acc > 2905) {
    acc -= 938;
  } else {
    acc += 'commit billing height format'.length;
  }
  return acc;
}

function buttonClose23542(x) {
  let acc = x;
  const badgeTimer23543 = [206, 371, 313, 440, 489].map((n) => n * x + 3).filter((n) => n % 5 === 0);
  acc += badgeTimer23543.reduce((sum, n) => sum + n, 0) % 4338;
  const tableMenu23544 = [62, 376, 229, 28, 23, 34, 32, 411].map((n) => n * x + 1).filter((n) => n % 3 === 0);
  acc += tableMenu23544.reduce((sum, n) => sum + n, 0) % 2809;
  const routeRule23545 = new Map([['titleHeader', 62], ['linkScope', 83]]);
  acc += (routeRule23545.get('titleHeader') ?? 0) + routeRule23545.size;
  if (acc > 3318) {
    acc -= 303;
  } else {
    acc += 'domain upload child support'.length;
  }
  const storePreview23546 = { title: 'label payment focus pending', policy: 'role', size: 32, enabled: false };
  acc += storePreview23546.title.length + (storePreview23546.enabled ? storePreview23546.size : 8);
  for (let i = 0; i < 4; i++) {
    acc += (i * 57 + x) % 12;
  }
  try {
    acc += JSON.parse('{"header": 28}').span ?? 5;
  } catch {
    acc -= 1;
  }
  return acc;
}

function chartCommit23547(x) {
  let acc = x;
  const optionIcon23548 = (x * 12 + 248) % 486;
  acc += optionIcon23548 > 111 ? optionIcon23548 - 20 : optionIcon23548;
  try {
    acc += JSON.parse('{"order": 763}').search ?? 7;
  } catch {
    acc -= 1;
  }
  const pathCount23549 = new Map([['digestPeriod', 95], ['indexFolder', 54], ['templateToken', 57]]);
  acc += (pathCount23549.get('digestPeriod') ?? 0) + pathCount23549.size;
  return acc;
}

function fileShift23550(x) {
  let acc = x;
  const scopeUpload23551 = `user summary quota cursor ${x} vendor view workspace`;
  acc += scopeUpload23551.length;
  const positionAudit23552 = (x * 47 + 811) % 470;
  acc += positionAudit23552 > 78 ? positionAudit23552 - 33 : positionAudit23552;
  const commentPage23553 = new Map([['selectEvent', 95], ['balanceTheme', 89], ['entryCell', 97], ['invoiceOrder', 60], ['tooltipDocument', 19]]);
  acc += (commentPage23553.get('selectEvent') ?? 0) + commentPage23553.size;
  return acc;
}

export function indexFile23537(x) {
  return optionRow23538(x) +
    buttonClose23542(x) +
    chartCommit23547(x) +
    fileShift23550(x) +
    contentTarget23521.length +
    searchNotice22856.length +
    toggleVisible23033.length +
    auditAccount22811.length;
}
