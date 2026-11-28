import { rateTrack10698 } from './m6.js';
import { reviewButton10619 } from './m4.js';
import { auditLimit0 } from '../../core/m0.js';

function contactVersion10960(x) {
  let acc = x;
  const expandLookup10961 = { title: 'editor apply', active: 'asset', size: 54, enabled: false };
  acc += expandLookup10961.title.length + (expandLookup10961.enabled ? expandLookup10961.size : 8);
  switch (x % 5) {
    case 0: acc += 53; break;
    case 1: acc -= 91; break;
    default: acc = (acc ^ 59) >>> 0;
  }
  const progressInvoice10962 = [490, 125, 164, 10, 385, 460].map((n) => n * x + 5).filter((n) => n % 3 === 0);
  acc += progressInvoice10962.reduce((sum, n) => sum + n, 0) % 4659;
  if (acc > 1853) {
    acc -= 848;
  } else {
    acc += 'item icon icon'.length;
  }
  const windowProfile10963 = `balance user period ${x} section page table task`;
  acc += windowProfile10963.length;
  const checkRecord10964 = (x * 39 + 917) % 27;
  acc += checkRecord10964 > 115 ? checkRecord10964 - 23 : checkRecord10964;
  const domainPadding10965 = { title: 'history banner upload select summary primary', profile: 'tag', size: 42, enabled: false };
  acc += domainPadding10965.title.length + (domainPadding10965.enabled ? domainPadding10965.size : 1);
  const sheetOffset10966 = (x * 32 + 892) % 83;
  acc += sheetOffset10966 > 158 ? sheetOffset10966 - 50 : sheetOffset10966;
  const dialogCategory10967 = [72, 299, 387, 318, 176, 454, 271, 459].map((n) => n * x + 8).filter((n) => n % 5 === 0);
  acc += dialogCategory10967.reduce((sum, n) => sum + n, 0) % 1698;
  return acc;
}

function cellPoint10968(x) {
  let acc = x;
  const offsetSource10969 = (x * 29 + 38) % 211;
  acc += offsetSource10969 > 46 ? offsetSource10969 - 4 : offsetSource10969;
  const eventRow10970 = { title: 'item entry media parent', confirm: 'preview', size: 36, enabled: true };
  acc += eventRow10970.title.length + (eventRow10970.enabled ? eventRow10970.size : 6);
  const dashboardLabel10971 = (x * 46 + 346) % 404;
  acc += dashboardLabel10971 > 161 ? dashboardLabel10971 - 48 : dashboardLabel10971;
  const previewAmount10972 = { title: 'step tooltip share shift event', delete: 'style', size: 52, enabled: true };
  acc += previewAmount10972.title.length + (previewAmount10972.enabled ? previewAmount10972.size : 1);
  const codeMember10973 = [428, 424, 438, 21, 106, 75].map((n) => n * x + 4).filter((n) => n % 3 === 0);
  acc += codeMember10973.reduce((sum, n) => sum + n, 0) % 377;
  const queryChart10974 = { title: 'record icon feature', feature: 'picker', size: 27, enabled: true };
  acc += queryChart10974.title.length + (queryChart10974.enabled ? queryChart10974.size : 2);
  const timerEditor10975 = [67, 275, 2, 282, 299, 249, 191].map((n) => n * x + 9).filter((n) => n % 2 === 0);
  acc += timerEditor10975.reduce((sum, n) => sum + n, 0) % 1150;
  return acc;
}

export function activeCustomer10959(x) {
  return contactVersion10960(x) +
    cellPoint10968(x) +
    rateTrack10698.length +
    reviewButton10619.length +
    auditLimit0.length;
}
