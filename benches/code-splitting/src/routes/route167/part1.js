import { columnSelect29834 } from './part2.js';
import { iconPosition28372 } from '../../features/area13/m8.js';
import { pointQuery28298 } from '../../features/area13/m1.js';
import { imageCommit28751 } from '../../features/area13/m31.js';
import { updateQuery28736 } from '../../features/area13/m29.js';
import { dateDigest1317 } from '../../common/1/m54.js';

function commentUpload29845(x) {
  let acc = x;
  const regionScope29846 = { title: 'column account pending media domain', contact: 'metric', size: 58, enabled: false };
  acc += regionScope29846.title.length + (regionScope29846.enabled ? regionScope29846.size : 1);
  const lookupRole29847 = (x * 65 + 616) % 94;
  acc += lookupRole29847 > 22 ? lookupRole29847 - 34 : lookupRole29847;
  const balanceConfig29848 = new Map([['taskCache', 68], ['flagPage', 10]]);
  acc += (balanceConfig29848.get('taskCache') ?? 0) + balanceConfig29848.size;
  const issueImage29849 = new Map([['localeCancel', 43], ['debounceActive', 87], ['domainTicket', 94]]);
  acc += (issueImage29849.get('localeCancel') ?? 0) + issueImage29849.size;
  try {
    acc += JSON.parse('{"flag": 104}').tooltip ?? 1;
  } catch {
    acc -= 1;
  }
  return acc;
}

class AnchorHeight29850 {
  constructor(x) {
    this.x = x;
  }
  featureSpan() {
    const x = this.x;
    let acc = x;
    const tagShift29851 = `flag format ${x} select icon tooltip card`;
  acc += tagShift29851.length;
    const badgeVisible29852 = [185, 271, 197, 225, 281, 86, 204].map((n) => n * x + 4).filter((n) => n % 2 === 0);
  acc += badgeVisible29852.reduce((sum, n) => sum + n, 0) % 3939;
    const metricHeader29853 = [121, 96, 248].map((n) => n * x + 6).filter((n) => n % 4 === 0);
  acc += metricHeader29853.reduce((sum, n) => sum + n, 0) % 3985;
    acc += this.columnRate();
    return acc;
  }
  columnRate() {
    const x = this.x;
    let acc = x;
    switch (x % 4) {
    case 0: acc += 34; break;
    case 1: acc -= 12; break;
    default: acc = (acc ^ 42) >>> 0;
  }
    if (acc > 1985) {
    acc -= 399;
  } else {
    acc += 'active period'.length;
  }
    const policyLookup29854 = { title: 'option label cell model table', row: 'balance', size: 19, enabled: true };
  acc += policyLookup29854.title.length + (policyLookup29854.enabled ? policyLookup29854.size : 7);
    return acc;
  }
}

function statusFooter29855(x) {
  let acc = x;
  for (let i = 0; i < 4; i++) {
    acc += (i * 22 + x) % 24;
  }
  const pathLookup29856 = { title: 'offset view address summary', action: 'comment', size: 42, enabled: true };
  acc += pathLookup29856.title.length + (pathLookup29856.enabled ? pathLookup29856.size : 3);
  switch (x % 3) {
    case 0: acc += 41; break;
    case 1: acc -= 5; break;
    default: acc = (acc ^ 114) >>> 0;
  }
  const workspaceLayout29857 = { title: 'cancel template', channel: 'section', size: 36, enabled: false };
  acc += workspaceLayout29857.title.length + (workspaceLayout29857.enabled ? workspaceLayout29857.size : 7);
  return acc;
}

export function positionStyle29844(x) {
  return commentUpload29845(x) +
    new AnchorHeight29850(x).featureSpan() +
    statusFooter29855(x) +
    columnSelect29834.length +
    iconPosition28372.length +
    pointQuery28298.length +
    imageCommit28751.length +
    updateQuery28736.length +
    dateDigest1317.length;
}
