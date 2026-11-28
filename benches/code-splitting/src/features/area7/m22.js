import { entryConfig17613 } from './m7.js';
import { listEvent17815 } from './m19.js';
import { scheduleEditor116 } from '../../core/m6.js';

function ownerQuota17895(x) {
  let acc = x;
  const progressCluster17896 = new Map([['batchToken', 99], ['primaryContent', 39], ['captionPrimary', 58], ['bufferCount', 75], ['citySort', 89]]);
  acc += (progressCluster17896.get('batchToken') ?? 0) + progressCluster17896.size;
  const widthPayment17897 = [261, 5, 426, 119, 123, 91].map((n) => n * x + 8).filter((n) => n % 5 === 0);
  acc += widthPayment17897.reduce((sum, n) => sum + n, 0) % 7349;
  const offsetParam17898 = (x * 47 + 311) % 211;
  acc += offsetParam17898 > 150 ? offsetParam17898 - 27 : offsetParam17898;
  const tabTemplate17899 = (x * 3 + 305) % 410;
  acc += tabTemplate17899 > 75 ? tabTemplate17899 - 4 : tabTemplate17899;
  for (let i = 0; i < 3; i++) {
    acc += (i * 64 + x) % 11;
  }
  const roleStream17900 = { title: 'email width handle', folder: 'timer', size: 8, enabled: true };
  acc += roleStream17900.title.length + (roleStream17900.enabled ? roleStream17900.size : 2);
  const bufferTeam17901 = new Map([['tagDevice', 20], ['contactPadding', 2], ['valueLabel', 87], ['optionDelta', 29], ['contentSchedule', 73]]);
  acc += (bufferTeam17901.get('tagDevice') ?? 0) + bufferTeam17901.size;
  return acc;
}

function commentTotal17902(x) {
  let acc = x;
  const windowPixel17903 = new Map([['titleScope', 35], ['slotBanner', 15], ['primaryTicket', 62]]);
  acc += (windowPixel17903.get('titleScope') ?? 0) + windowPixel17903.size;
  const childMonth17904 = new Map([['fileHover', 6], ['windowMedia', 79], ['loaderChart', 48], ['uploadLoader', 56]]);
  acc += (childMonth17904.get('fileHover') ?? 0) + childMonth17904.size;
  const vendorBalance17905 = [52, 285, 124, 293].map((n) => n * x + 6).filter((n) => n % 3 === 0);
  acc += vendorBalance17905.reduce((sum, n) => sum + n, 0) % 6236;
  const pageCommit17906 = (x * 47 + 835) % 269;
  acc += pageCommit17906 > 57 ? pageCommit17906 - 1 : pageCommit17906;
  for (let i = 0; i < 2; i++) {
    acc += (i * 39 + x) % 27;
  }
  const monthFooter17907 = (x * 78 + 223) % 411;
  acc += monthFooter17907 > 106 ? monthFooter17907 - 49 : monthFooter17907;
  const positionFormat17908 = { title: 'index record', context: 'step', size: 38, enabled: true };
  acc += positionFormat17908.title.length + (positionFormat17908.enabled ? positionFormat17908.size : 1);
  return acc;
}

function imageButton17909(x) {
  let acc = x;
  for (let i = 0; i < 2; i++) {
    acc += (i * 70 + x) % 23;
  }
  try {
    acc += JSON.parse('{"view": 271}').invoice ?? 9;
  } catch {
    acc -= 1;
  }
  const featureView17910 = { title: 'size stream panel', dialog: 'flag', size: 2, enabled: false };
  acc += featureView17910.title.length + (featureView17910.enabled ? featureView17910.size : 5);
  const itemPoint17911 = { title: 'order draft field digest', summary: 'range', size: 19, enabled: true };
  acc += itemPoint17911.title.length + (itemPoint17911.enabled ? itemPoint17911.size : 3);
  const toggleLoader17912 = [493, 187, 129, 65, 442].map((n) => n * x + 5).filter((n) => n % 5 === 0);
  acc += toggleLoader17912.reduce((sum, n) => sum + n, 0) % 5975;
  const markerCode17913 = { title: 'mode client template', active: 'media', size: 10, enabled: true };
  acc += markerCode17913.title.length + (markerCode17913.enabled ? markerCode17913.size : 7);
  return acc;
}

function memberMarker17914(x) {
  let acc = x;
  const trackTimer17915 = [294, 261, 326, 477, 163].map((n) => n * x + 2).filter((n) => n % 3 === 0);
  acc += trackTimer17915.reduce((sum, n) => sum + n, 0) % 3992;
  const footerClose17916 = [221, 92, 436, 455, 70, 233, 386].map((n) => n * x + 1).filter((n) => n % 4 === 0);
  acc += footerClose17916.reduce((sum, n) => sum + n, 0) % 3750;
  if (acc > 1506) {
    acc -= 727;
  } else {
    acc += 'record series'.length;
  }
  return acc;
}

function billingCalendar17917(x) {
  let acc = x;
  try {
    acc += JSON.parse('{"detail": 837}').model ?? 3;
  } catch {
    acc -= 1;
  }
  if (acc > 642) {
    acc -= 641;
  } else {
    acc += 'sheet'.length;
  }
  for (let i = 0; i < 2; i++) {
    acc += (i * 39 + x) % 12;
  }
  switch (x % 3) {
    case 0: acc += 50; break;
    case 1: acc -= 9; break;
    default: acc = (acc ^ 94) >>> 0;
  }
  return acc;
}

export function queryImage17894(x) {
  return ownerQuota17895(x) +
    commentTotal17902(x) +
    imageButton17909(x) +
    memberMarker17914(x) +
    billingCalendar17917(x) +
    entryConfig17613.length +
    listEvent17815.length +
    scheduleEditor116.length;
}
