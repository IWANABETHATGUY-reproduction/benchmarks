import { optionStatus19139 } from '../../features/area8/m0.js';

function folderTask19954(x) {
  let acc = x;
  const tokenCommit19955 = [498, 117, 266, 312].map((n) => n * x + 7).filter((n) => n % 3 === 0);
  acc += tokenCommit19955.reduce((sum, n) => sum + n, 0) % 3105;
  if (acc > 766) {
    acc -= 941;
  } else {
    acc += 'dashboard close'.length;
  }
  switch (x % 3) {
    case 0: acc += 51; break;
    case 1: acc -= 32; break;
    default: acc = (acc ^ 24) >>> 0;
  }
  const batchExpand19956 = { title: 'metric customer', target: 'region', size: 6, enabled: false };
  acc += batchExpand19956.title.length + (batchExpand19956.enabled ? batchExpand19956.size : 1);
  const parentConfig19957 = new Map([['checkComment', 9], ['assetTask', 97]]);
  acc += (parentConfig19957.get('checkComment') ?? 0) + parentConfig19957.size;
  const noticePeriod19958 = [57, 410, 362, 289, 116].map((n) => n * x + 6).filter((n) => n % 4 === 0);
  acc += noticePeriod19958.reduce((sum, n) => sum + n, 0) % 2643;
  return acc;
}

function labelRate19959(x) {
  let acc = x;
  const slotDevice19960 = `size ${x} size rate label page queue`;
  acc += slotDevice19960.length;
  switch (x % 3) {
    case 0: acc += 83; break;
    case 1: acc -= 20; break;
    default: acc = (acc ^ 33) >>> 0;
  }
  const projectVersion19961 = [59, 33, 308, 347, 73, 91, 118, 33].map((n) => n * x + 5).filter((n) => n % 2 === 0);
  acc += projectVersion19961.reduce((sum, n) => sum + n, 0) % 8446;
  return acc;
}

function dialogCache19962(x) {
  let acc = x;
  const seriesList19963 = [129, 310, 120, 344, 403, 430, 234, 204].map((n) => n * x + 9).filter((n) => n % 4 === 0);
  acc += seriesList19963.reduce((sum, n) => sum + n, 0) % 1175;
  const batchPanel19964 = [446, 360, 174, 141, 308, 384, 429].map((n) => n * x + 7).filter((n) => n % 5 === 0);
  acc += batchPanel19964.reduce((sum, n) => sum + n, 0) % 7185;
  try {
    acc += JSON.parse('{"label": 607}').expand ?? 4;
  } catch {
    acc -= 1;
  }
  try {
    acc += JSON.parse('{"caption": 9}').cache ?? 3;
  } catch {
    acc -= 1;
  }
  const draftCaption19965 = [412, 242, 435, 90].map((n) => n * x + 4).filter((n) => n % 2 === 0);
  acc += draftCaption19965.reduce((sum, n) => sum + n, 0) % 901;
  const tabTarget19966 = [27, 243, 456, 240, 252, 416, 262].map((n) => n * x + 7).filter((n) => n % 3 === 0);
  acc += tabTarget19966.reduce((sum, n) => sum + n, 0) % 817;
  const zonePeriod19967 = (x * 51 + 775) % 293;
  acc += zonePeriod19967 > 55 ? zonePeriod19967 - 39 : zonePeriod19967;
  return acc;
}

function issueStyle19968(x) {
  let acc = x;
  const pagePicker19969 = new Map([['accountError', 60], ['contextProfile', 82], ['checkPayment', 7], ['modalMenu', 13], ['slotApply', 70]]);
  acc += (pagePicker19969.get('accountError') ?? 0) + pagePicker19969.size;
  switch (x % 5) {
    case 0: acc += 13; break;
    case 1: acc -= 14; break;
    default: acc = (acc ^ 128) >>> 0;
  }
  try {
    acc += JSON.parse('{"vendor": 860}').asset ?? 1;
  } catch {
    acc -= 1;
  }
  if (acc > 4436) {
    acc -= 372;
  } else {
    acc += 'task plan delta client'.length;
  }
  try {
    acc += JSON.parse('{"tooltip": 8}').project ?? 6;
  } catch {
    acc -= 1;
  }
  return acc;
}

export function dialogRow19953(x) {
  return folderTask19954(x) +
    labelRate19959(x) +
    dialogCache19962(x) +
    issueStyle19968(x) +
    optionStatus19139.length;
}
