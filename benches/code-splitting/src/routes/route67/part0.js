import { displayMenu15356 } from './part1.js';
import { toggleStep14000 } from '../../features/area5/m0.js';
import { sizeTeam14006 } from '../../features/area5/m1.js';
import { hoverClient658 } from '../../common/0/m4.js';

class SampleSearch15382 {
  constructor(x) {
    this.x = x;
  }
  paymentMetric() {
    const x = this.x;
    let acc = x;
    const spanUpload15383 = (x * 57 + 927) % 120;
  acc += spanUpload15383 > 102 ? spanUpload15383 - 2 : spanUpload15383;
    for (let i = 0; i < 4; i++) {
    acc += (i * 10 + x) % 25;
  }
    const routeDelta15384 = `label config ${x} progress chart shadow`;
  acc += routeDelta15384.length;
    return acc;
  }
}

function scheduleThread15385(x) {
  let acc = x;
  if (acc > 4498) {
    acc -= 297;
  } else {
    acc += 'caption expand'.length;
  }
  try {
    acc += JSON.parse('{"picker": 503}').frame ?? 4;
  } catch {
    acc -= 1;
  }
  const frameReport15386 = { title: 'order layout folder mode', trend: 'client', size: 6, enabled: true };
  acc += frameReport15386.title.length + (frameReport15386.enabled ? frameReport15386.size : 4);
  const requestCollapse15387 = (x * 43 + 583) % 414;
  acc += requestCollapse15387 > 40 ? requestCollapse15387 - 3 : requestCollapse15387;
  const calendarConfig15388 = (x * 28 + 551) % 203;
  acc += calendarConfig15388 > 196 ? calendarConfig15388 - 41 : calendarConfig15388;
  switch (x % 5) {
    case 0: acc += 45; break;
    case 1: acc -= 45; break;
    default: acc = (acc ^ 138) >>> 0;
  }
  for (let i = 0; i < 2; i++) {
    acc += (i * 34 + x) % 21;
  }
  return acc;
}

function sizeIndex15389(x) {
  let acc = x;
  const regionTrack15390 = new Map([['fileUpload', 65], ['pageMode', 54], ['sourceWindow', 15], ['codeTrack', 31]]);
  acc += (regionTrack15390.get('fileUpload') ?? 0) + regionTrack15390.size;
  if (acc > 3843) {
    acc -= 821;
  } else {
    acc += 'queue month user column'.length;
  }
  const ownerHeight15391 = new Map([['historyTag', 74], ['queueWorkspace', 38]]);
  acc += (ownerHeight15391.get('historyTag') ?? 0) + ownerHeight15391.size;
  for (let i = 0; i < 2; i++) {
    acc += (i * 46 + x) % 24;
  }
  const marginLoader15392 = `label review period ${x} code status drawer`;
  acc += marginLoader15392.length;
  if (acc > 1174) {
    acc -= 696;
  } else {
    acc += 'source'.length;
  }
  for (let i = 0; i < 2; i++) {
    acc += (i * 13 + x) % 25;
  }
  const scopeBanner15393 = (x * 44 + 715) % 136;
  acc += scopeBanner15393 > 177 ? scopeBanner15393 - 48 : scopeBanner15393;
  return acc;
}

function batchBranch15394(x) {
  let acc = x;
  const noticeEditor15395 = `config position screen picker anchor ${x} card detail pixel delete hover`;
  acc += noticeEditor15395.length;
  const threadAccount15396 = new Map([['deviceBalance', 81], ['previewDigest', 56]]);
  acc += (threadAccount15396.get('deviceBalance') ?? 0) + threadAccount15396.size;
  const messageMarker15397 = (x * 94 + 18) % 437;
  acc += messageMarker15397 > 190 ? messageMarker15397 - 4 : messageMarker15397;
  return acc;
}

function streamEdge15398(x) {
  let acc = x;
  const chartCancel15399 = { title: 'upload mode zone', value: 'limit', size: 14, enabled: true };
  acc += chartCancel15399.title.length + (chartCancel15399.enabled ? chartCancel15399.size : 4);
  try {
    acc += JSON.parse('{"group": 991}').role ?? 4;
  } catch {
    acc -= 1;
  }
  const zoneInvoice15400 = `span shift region client limit ${x} pixel`;
  acc += zoneInvoice15400.length;
  switch (x % 4) {
    case 0: acc += 1; break;
    case 1: acc -= 26; break;
    default: acc = (acc ^ 89) >>> 0;
  }
  return acc;
}

function draftPopup15401(x) {
  let acc = x;
  const featureExport15402 = new Map([['metricUpdate', 77], ['eventList', 65]]);
  acc += (featureExport15402.get('metricUpdate') ?? 0) + featureExport15402.size;
  try {
    acc += JSON.parse('{"calendar": 761}').document ?? 7;
  } catch {
    acc -= 1;
  }
  const anchorBatch15403 = `collapse entry digest ${x} collapse primary tooltip`;
  acc += anchorBatch15403.length;
  if (acc > 4519) {
    acc -= 331;
  } else {
    acc += 'record source email message'.length;
  }
  const pagePosition15404 = { title: 'delete item share task cancel footer', parent: 'display', size: 28, enabled: false };
  acc += pagePosition15404.title.length + (pagePosition15404.enabled ? pagePosition15404.size : 2);
  const pageSchedule15405 = `customer limit margin ${x} offset contact`;
  acc += pageSchedule15405.length;
  const versionIndex15406 = [111, 295, 346, 210].map((n) => n * x + 1).filter((n) => n % 3 === 0);
  acc += versionIndex15406.reduce((sum, n) => sum + n, 0) % 7641;
  return acc;
}

export function primarySetting15381(x) {
  return new SampleSearch15382(x).paymentMetric() +
    scheduleThread15385(x) +
    sizeIndex15389(x) +
    batchBranch15394(x) +
    streamEdge15398(x) +
    draftPopup15401(x) +
    displayMenu15356.length +
    toggleStep14000.length +
    sizeTeam14006.length +
    hoverClient658.length;
}
