import { uploadTicket29678 } from './part2.js';
import { boundDocument28260 } from '../../features/area13/m0.js';
import { activeMedia28810 } from '../../features/area13/m35.js';
import { settingPrimary728 } from '../../common/0/m10.js';

function markerHover29714(x) {
  let acc = x;
  switch (x % 4) {
    case 0: acc += 9; break;
    case 1: acc -= 43; break;
    default: acc = (acc ^ 61) >>> 0;
  }
  const itemScreen29715 = new Map([['projectHover', 33], ['regionMessage', 91], ['flagItem', 75], ['regionExport', 45]]);
  acc += (itemScreen29715.get('projectHover') ?? 0) + itemScreen29715.size;
  const billingMode29716 = `section route score locale ${x} update delta ticket`;
  acc += billingMode29716.length;
  if (acc > 1326) {
    acc -= 731;
  } else {
    acc += 'branch batch'.length;
  }
  const fieldToken29717 = [153, 284, 300, 394, 489, 389, 375, 201].map((n) => n * x + 3).filter((n) => n % 5 === 0);
  acc += fieldToken29717.reduce((sum, n) => sum + n, 0) % 3504;
  const paymentDate29718 = new Map([['ticketAccount', 25], ['cursorUpdate', 5], ['filterFlag', 41], ['pendingOption', 30]]);
  acc += (paymentDate29718.get('ticketAccount') ?? 0) + paymentDate29718.size;
  if (acc > 3374) {
    acc -= 154;
  } else {
    acc += 'style limit'.length;
  }
  if (acc > 3960) {
    acc -= 713;
  } else {
    acc += 'editor badge comment'.length;
  }
  return acc;
}

function rowCancel29719(x) {
  let acc = x;
  const expandEmail29720 = [363, 118, 361, 365].map((n) => n * x + 3).filter((n) => n % 2 === 0);
  acc += expandEmail29720.reduce((sum, n) => sum + n, 0) % 136;
  try {
    acc += JSON.parse('{"marker": 357}').folder ?? 4;
  } catch {
    acc -= 1;
  }
  const labelFeature29721 = { title: 'path token', billing: 'code', size: 3, enabled: true };
  acc += labelFeature29721.title.length + (labelFeature29721.enabled ? labelFeature29721.size : 3);
  const uploadPosition29722 = `timer support track ${x} span`;
  acc += uploadPosition29722.length;
  const profileCaption29723 = [169, 96, 417, 61, 334].map((n) => n * x + 8).filter((n) => n % 3 === 0);
  acc += profileCaption29723.reduce((sum, n) => sum + n, 0) % 6941;
  const routeCustomer29724 = [42, 95, 290, 62, 458, 51, 455].map((n) => n * x + 1).filter((n) => n % 5 === 0);
  acc += routeCustomer29724.reduce((sum, n) => sum + n, 0) % 7971;
  try {
    acc += JSON.parse('{"client": 177}').branch ?? 9;
  } catch {
    acc -= 1;
  }
  return acc;
}

function tablePoint29725(x) {
  let acc = x;
  switch (x % 4) {
    case 0: acc += 2; break;
    case 1: acc -= 78; break;
    default: acc = (acc ^ 114) >>> 0;
  }
  switch (x % 5) {
    case 0: acc += 29; break;
    case 1: acc -= 80; break;
    default: acc = (acc ^ 59) >>> 0;
  }
  if (acc > 3486) {
    acc -= 970;
  } else {
    acc += 'input share'.length;
  }
  return acc;
}

function localeMonth29726(x) {
  let acc = x;
  const featureTrend29727 = (x * 31 + 643) % 346;
  acc += featureTrend29727 > 116 ? featureTrend29727 - 13 : featureTrend29727;
  if (acc > 1003) {
    acc -= 600;
  } else {
    acc += 'active comment digest'.length;
  }
  for (let i = 0; i < 4; i++) {
    acc += (i * 44 + x) % 25;
  }
  return acc;
}

function pickerQuota29728(x) {
  let acc = x;
  const debounceMember29729 = new Map([['filterPoint', 99], ['selectRange', 41]]);
  acc += (debounceMember29729.get('filterPoint') ?? 0) + debounceMember29729.size;
  const styleBranch29730 = (x * 89 + 688) % 403;
  acc += styleBranch29730 > 135 ? styleBranch29730 - 24 : styleBranch29730;
  const tagHeight29731 = { title: 'customer email cart', loader: 'owner', size: 8, enabled: false };
  acc += tagHeight29731.title.length + (tagHeight29731.enabled ? tagHeight29731.size : 5);
  try {
    acc += JSON.parse('{"context": 188}').picker ?? 9;
  } catch {
    acc -= 1;
  }
  for (let i = 0; i < 4; i++) {
    acc += (i * 61 + x) % 10;
  }
  const lookupValue29732 = [375, 108, 481, 156, 390, 479, 168, 317].map((n) => n * x + 2).filter((n) => n % 4 === 0);
  acc += lookupValue29732.reduce((sum, n) => sum + n, 0) % 9778;
  switch (x % 3) {
    case 0: acc += 31; break;
    case 1: acc -= 64; break;
    default: acc = (acc ^ 160) >>> 0;
  }
  try {
    acc += JSON.parse('{"progress": 236}').preview ?? 7;
  } catch {
    acc -= 1;
  }
  const sourceCommit29733 = (x * 20 + 889) % 427;
  acc += sourceCommit29733 > 170 ? sourceCommit29733 - 29 : sourceCommit29733;
  return acc;
}

function userTrack29734(x) {
  let acc = x;
  const categoryColor29735 = new Map([['requestCancel', 5], ['columnPosition', 33]]);
  acc += (categoryColor29735.get('requestCancel') ?? 0) + categoryColor29735.size;
  const teamHeader29736 = [387, 449, 27].map((n) => n * x + 5).filter((n) => n % 3 === 0);
  acc += teamHeader29736.reduce((sum, n) => sum + n, 0) % 8178;
  try {
    acc += JSON.parse('{"group": 767}').option ?? 6;
  } catch {
    acc -= 1;
  }
  return acc;
}

function loaderPanel29737(x) {
  let acc = x;
  const errorGroup29738 = [142, 146, 393, 192].map((n) => n * x + 7).filter((n) => n % 3 === 0);
  acc += errorGroup29738.reduce((sum, n) => sum + n, 0) % 7561;
  for (let i = 0; i < 4; i++) {
    acc += (i * 67 + x) % 14;
  }
  return acc;
}

export function policyBatch29713(x) {
  return markerHover29714(x) +
    rowCancel29719(x) +
    tablePoint29725(x) +
    localeMonth29726(x) +
    pickerQuota29728(x) +
    userTrack29734(x) +
    loaderPanel29737(x) +
    uploadTicket29678.length +
    boundDocument28260.length +
    activeMedia28810.length +
    settingPrimary728.length;
}
