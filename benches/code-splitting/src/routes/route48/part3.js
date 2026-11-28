import { titleLink13027 } from './part4.js';
import { cartShadow12595 } from '../../features/area4/m13.js';
import { trendPosition12447 } from '../../features/area4/m5.js';
import { countNumber12657 } from '../../features/area4/m20.js';
import { groupContact12372 } from '../../features/area4/m0.js';
import { cartCategory631 } from '../../common/0/m0.js';
import { auditLimit0 } from '../../core/m0.js';

function positionVersion13040(x) {
  let acc = x;
  const planError13041 = new Map([['mediaHandle', 84], ['lookupMode', 31], ['targetConfirm', 14], ['itemAccount', 11], ['tableDate', 50]]);
  acc += (planError13041.get('mediaHandle') ?? 0) + planError13041.size;
  for (let i = 0; i < 2; i++) {
    acc += (i * 61 + x) % 20;
  }
  const versionBranch13042 = { title: 'email notice confirm comment', cache: 'param', size: 25, enabled: true };
  acc += versionBranch13042.title.length + (versionBranch13042.enabled ? versionBranch13042.size : 8);
  switch (x % 5) {
    case 0: acc += 51; break;
    case 1: acc -= 20; break;
    default: acc = (acc ^ 248) >>> 0;
  }
  const valueDashboard13043 = [53, 238, 373, 470, 489, 263].map((n) => n * x + 1).filter((n) => n % 4 === 0);
  acc += valueDashboard13043.reduce((sum, n) => sum + n, 0) % 9254;
  return acc;
}

function badgeTimer13044(x) {
  let acc = x;
  const linkDelete13045 = new Map([['threadHover', 27], ['styleSpan', 34], ['editorRole', 32], ['dashboardActive', 5], ['periodAudit', 73]]);
  acc += (linkDelete13045.get('threadHover') ?? 0) + linkDelete13045.size;
  const assetPanel13046 = [451, 192, 9, 401, 194, 411].map((n) => n * x + 6).filter((n) => n % 3 === 0);
  acc += assetPanel13046.reduce((sum, n) => sum + n, 0) % 439;
  switch (x % 4) {
    case 0: acc += 12; break;
    case 1: acc -= 76; break;
    default: acc = (acc ^ 32) >>> 0;
  }
  return acc;
}

function filterPeriod13047(x) {
  let acc = x;
  for (let i = 0; i < 4; i++) {
    acc += (i * 11 + x) % 27;
  }
  const emailColumn13048 = new Map([['loaderFolder', 0], ['tableSample', 22], ['cityBuffer', 87], ['digestSample', 69], ['heightIssue', 20]]);
  acc += (emailColumn13048.get('loaderFolder') ?? 0) + emailColumn13048.size;
  const streamFilter13049 = new Map([['resultChannel', 47], ['ruleTotal', 86]]);
  acc += (streamFilter13049.get('resultChannel') ?? 0) + streamFilter13049.size;
  try {
    acc += JSON.parse('{"detail": 937}').option ?? 7;
  } catch {
    acc -= 1;
  }
  return acc;
}

export function localeLookup13039(x) {
  return positionVersion13040(x) +
    badgeTimer13044(x) +
    filterPeriod13047(x) +
    titleLink13027.length +
    cartShadow12595.length +
    trendPosition12447.length +
    countNumber12657.length +
    groupContact12372.length +
    cartCategory631.length +
    auditLimit0.length;
}
