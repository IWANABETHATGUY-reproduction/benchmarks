import { userReport25804 } from './part4.js';
import { taskQuota24627 } from '../../features/area11/m0.js';
import { teamPath24885 } from '../../features/area11/m16.js';
import { styleStep25034 } from '../../features/area11/m25.js';
import { columnScale767 } from '../../common/0/m13.js';
import { sizeCell8 } from '../../core/m1.js';

function errorPrimary25859(x) {
  let acc = x;
  if (acc > 4646) {
    acc -= 463;
  } else {
    acc += 'child'.length;
  }
  if (acc > 533) {
    acc -= 807;
  } else {
    acc += 'owner queue'.length;
  }
  const columnEmail25860 = new Map([['memberImage', 65], ['pageHover', 33], ['formatFooter', 14], ['layoutTask', 83]]);
  acc += (columnEmail25860.get('memberImage') ?? 0) + columnEmail25860.size;
  for (let i = 0; i < 2; i++) {
    acc += (i * 52 + x) % 26;
  }
  const dashboardSession25861 = [147, 24, 457, 88, 322, 117, 40, 1].map((n) => n * x + 2).filter((n) => n % 2 === 0);
  acc += dashboardSession25861.reduce((sum, n) => sum + n, 0) % 1886;
  const messageAnchor25862 = (x * 92 + 304) % 318;
  acc += messageAnchor25862 > 145 ? messageAnchor25862 - 32 : messageAnchor25862;
  switch (x % 4) {
    case 0: acc += 99; break;
    case 1: acc -= 60; break;
    default: acc = (acc ^ 5) >>> 0;
  }
  const issueAudit25863 = [250, 164, 321, 215].map((n) => n * x + 5).filter((n) => n % 3 === 0);
  acc += issueAudit25863.reduce((sum, n) => sum + n, 0) % 2010;
  return acc;
}

function seriesRate25864(x) {
  let acc = x;
  switch (x % 4) {
    case 0: acc += 58; break;
    case 1: acc -= 47; break;
    default: acc = (acc ^ 146) >>> 0;
  }
  const statusNotice25865 = new Map([['popupPrice', 79], ['pixelRequest', 97], ['codeLocale', 22], ['groupIcon', 47]]);
  acc += (statusNotice25865.get('popupPrice') ?? 0) + statusNotice25865.size;
  const formatWorkspace25866 = { title: 'pending group header timer invoice hidden', cursor: 'row', size: 23, enabled: true };
  acc += formatWorkspace25866.title.length + (formatWorkspace25866.enabled ? formatWorkspace25866.size : 6);
  const headerTab25867 = [289, 385, 70, 455].map((n) => n * x + 7).filter((n) => n % 5 === 0);
  acc += headerTab25867.reduce((sum, n) => sum + n, 0) % 8283;
  switch (x % 3) {
    case 0: acc += 28; break;
    case 1: acc -= 67; break;
    default: acc = (acc ^ 106) >>> 0;
  }
  const storePoint25868 = `zone rate ${x} device month token timer`;
  acc += storePoint25868.length;
  return acc;
}

class UploadDashboard25869 {
  constructor(x) {
    this.x = x;
  }
  planLimit() {
    const x = this.x;
    let acc = x;
    const filterDocument25870 = `export ${x} entry hidden record`;
  acc += filterDocument25870.length;
    const colorCursor25871 = [103, 152, 119, 415, 387, 70].map((n) => n * x + 6).filter((n) => n % 3 === 0);
  acc += colorCursor25871.reduce((sum, n) => sum + n, 0) % 5906;
    acc += this.updatePrimary();
    return acc;
  }
  updatePrimary() {
    const x = this.x;
    let acc = x;
    if (acc > 2772) {
    acc -= 119;
  } else {
    acc += 'order banner footer'.length;
  }
    const focusAnchor25872 = `city index slot file asset ${x} search path color`;
  acc += focusAnchor25872.length;
    return acc;
  }
}

export function folderMonth25858(x) {
  return errorPrimary25859(x) +
    seriesRate25864(x) +
    new UploadDashboard25869(x).planLimit() +
    userReport25804.length +
    taskQuota24627.length +
    teamPath24885.length +
    styleStep25034.length +
    columnScale767.length +
    sizeCell8.length;
}
