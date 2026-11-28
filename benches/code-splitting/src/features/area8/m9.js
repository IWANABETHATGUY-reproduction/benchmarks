import { filter as rxFilter, BehaviorSubject as rxBehaviorSubject } from 'rxjs';
import { auditLimit0 } from '../../core/m0.js';

function detailPolicy19294(x) {
  let acc = x;
  const contentLabel19295 = new Map([['contactOption', 23], ['headerLookup', 25], ['editorTeam', 83], ['templateTarget', 37], ['billingRange', 81]]);
  acc += (contentLabel19295.get('contactOption') ?? 0) + contentLabel19295.size;
  const columnSheet19296 = [263, 241, 201].map((n) => n * x + 2).filter((n) => n % 4 === 0);
  acc += columnSheet19296.reduce((sum, n) => sum + n, 0) % 9144;
  const configGroup19297 = new Map([['loaderCache', 12], ['versionSource', 75]]);
  acc += (configGroup19297.get('loaderCache') ?? 0) + configGroup19297.size;
  const tabRange19298 = { title: 'data schedule', padding: 'select', size: 17, enabled: false };
  acc += tabRange19298.title.length + (tabRange19298.enabled ? tabRange19298.size : 6);
  const primaryAmount19299 = { title: 'lookup visible source header', search: 'range', size: 10, enabled: true };
  acc += primaryAmount19299.title.length + (primaryAmount19299.enabled ? primaryAmount19299.size : 5);
  const entryStatus19300 = `report ${x} customer filter format shadow`;
  acc += entryStatus19300.length;
  return acc;
}

function clusterShift19301(x) {
  let acc = x;
  if (acc > 268) {
    acc -= 192;
  } else {
    acc += 'offset check menu'.length;
  }
  switch (x % 4) {
    case 0: acc += 26; break;
    case 1: acc -= 81; break;
    default: acc = (acc ^ 74) >>> 0;
  }
  const billingDevice19302 = { title: 'marker source device', month: 'thread', size: 31, enabled: false };
  acc += billingDevice19302.title.length + (billingDevice19302.enabled ? billingDevice19302.size : 9);
  const paramExpand19303 = (x * 37 + 607) % 208;
  acc += paramExpand19303 > 59 ? paramExpand19303 - 10 : paramExpand19303;
  return acc;
}

export function popupCluster19293(x) {
  return detailPolicy19294(x) +
    clusterShift19301(x) +
    rxFilter.length +
    rxBehaviorSubject.length +
    auditLimit0.length;
}
