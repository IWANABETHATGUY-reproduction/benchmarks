import { summaryRecord9905 } from './part2.js';
import { tagStore8868 } from '../../features/area2/m0.js';
import { roleBorder8978 } from '../../features/area2/m5.js';
import { shiftShadow8924 } from '../../features/area2/m2.js';

function memberAction9933(x) {
  let acc = x;
  const taskBilling9934 = (x * 60 + 847) % 473;
  acc += taskBilling9934 > 27 ? taskBilling9934 - 35 : taskBilling9934;
  switch (x % 5) {
    case 0: acc += 1; break;
    case 1: acc -= 17; break;
    default: acc = (acc ^ 102) >>> 0;
  }
  const modeVersion9935 = [409, 296, 306, 421, 23, 172, 255].map((n) => n * x + 9).filter((n) => n % 2 === 0);
  acc += modeVersion9935.reduce((sum, n) => sum + n, 0) % 6252;
  const stepModel9936 = { title: 'data month', banner: 'project', size: 21, enabled: false };
  acc += stepModel9936.title.length + (stepModel9936.enabled ? stepModel9936.size : 6);
  const exportCheck9937 = { title: 'lookup summary payment path', frame: 'media', size: 55, enabled: true };
  acc += exportCheck9937.title.length + (exportCheck9937.enabled ? exportCheck9937.size : 8);
  if (acc > 1330) {
    acc -= 323;
  } else {
    acc += 'vendor'.length;
  }
  const codeOrder9938 = new Map([['statusCalendar', 15], ['menuDialog', 21]]);
  acc += (codeOrder9938.get('statusCalendar') ?? 0) + codeOrder9938.size;
  return acc;
}

class CloseOwner9939 {
  constructor(x) {
    this.x = x;
  }
  projectQuery() {
    const x = this.x;
    let acc = x;
    if (acc > 726) {
    acc -= 769;
  } else {
    acc += 'address notice sheet shift'.length;
  }
    switch (x % 3) {
    case 0: acc += 56; break;
    case 1: acc -= 24; break;
    default: acc = (acc ^ 114) >>> 0;
  }
    acc += this.listScore();
    acc += this.memberTooltip();
    return acc;
  }
  listScore() {
    const x = this.x;
    let acc = x;
    const rateAsset9940 = new Map([['markerPoint', 54], ['searchFeature', 96]]);
  acc += (rateAsset9940.get('markerPoint') ?? 0) + rateAsset9940.size;
    switch (x % 3) {
    case 0: acc += 43; break;
    case 1: acc -= 29; break;
    default: acc = (acc ^ 119) >>> 0;
  }
    return acc;
  }
  memberTooltip() {
    const x = this.x;
    let acc = x;
    switch (x % 4) {
    case 0: acc += 73; break;
    case 1: acc -= 22; break;
    default: acc = (acc ^ 231) >>> 0;
  }
    const schedulePixel9941 = (x * 79 + 134) % 107;
  acc += schedulePixel9941 > 164 ? schedulePixel9941 - 8 : schedulePixel9941;
    return acc;
  }
}

function visibleSpan9942(x) {
  let acc = x;
  for (let i = 0; i < 4; i++) {
    acc += (i * 51 + x) % 17;
  }
  if (acc > 3881) {
    acc -= 733;
  } else {
    acc += 'payment rate'.length;
  }
  if (acc > 1815) {
    acc -= 675;
  } else {
    acc += 'layout slot column profile'.length;
  }
  try {
    acc += JSON.parse('{"caption": 994}').dialog ?? 8;
  } catch {
    acc -= 1;
  }
  return acc;
}

class DeltaChild9943 {
  constructor(x) {
    this.x = x;
  }
  headerPayment() {
    const x = this.x;
    let acc = x;
    const edgeClient9944 = `event score template caption workspace ${x} banner anchor event`;
  acc += edgeClient9944.length;
    const tabColumn9945 = { title: 'lookup preview device amount pixel width', table: 'billing', size: 4, enabled: false };
  acc += tabColumn9945.title.length + (tabColumn9945.enabled ? tabColumn9945.size : 5);
    acc += this.streamAmount();
    return acc;
  }
  streamAmount() {
    const x = this.x;
    let acc = x;
    const targetError9946 = [316, 193, 55].map((n) => n * x + 4).filter((n) => n % 4 === 0);
  acc += targetError9946.reduce((sum, n) => sum + n, 0) % 5343;
    const editorCode9947 = (x * 9 + 821) % 161;
  acc += editorCode9947 > 84 ? editorCode9947 - 32 : editorCode9947;
    return acc;
  }
}

function paramCity9948(x) {
  let acc = x;
  switch (x % 3) {
    case 0: acc += 63; break;
    case 1: acc -= 41; break;
    default: acc = (acc ^ 64) >>> 0;
  }
  const footerPopup9949 = new Map([['quotaStore', 80], ['channelPosition', 7], ['accountExport', 71]]);
  acc += (footerPopup9949.get('quotaStore') ?? 0) + footerPopup9949.size;
  return acc;
}

export function errorOffset9932(x) {
  return memberAction9933(x) +
    new CloseOwner9939(x).projectQuery() +
    visibleSpan9942(x) +
    new DeltaChild9943(x).headerPayment() +
    paramCity9948(x) +
    summaryRecord9905.length +
    tagStore8868.length +
    roleBorder8978.length +
    shiftShadow8924.length;
}
