import { regionRange16472 } from './part2.js';
import { noticeStatus15708 } from '../../features/area6/m0.js';
import { pageEmail15718 } from '../../features/area6/m1.js';
import { displayPanel15742 } from '../../features/area6/m3.js';

function blockCaption16483(x) {
  let acc = x;
  const bannerLocale16484 = new Map([['cartReview', 82], ['tableTask', 22], ['modelSummary', 89], ['marginCart', 42], ['pathReport', 88]]);
  acc += (bannerLocale16484.get('cartReview') ?? 0) + bannerLocale16484.size;
  const resultPoint16485 = { title: 'progress caption list', tab: 'schedule', size: 1, enabled: false };
  acc += resultPoint16485.title.length + (resultPoint16485.enabled ? resultPoint16485.size : 4);
  if (acc > 3946) {
    acc -= 371;
  } else {
    acc += 'history audit total'.length;
  }
  const rateLookup16486 = (x * 87 + 635) % 321;
  acc += rateLookup16486 > 134 ? rateLookup16486 - 50 : rateLookup16486;
  try {
    acc += JSON.parse('{"source": 337}').media ?? 4;
  } catch {
    acc -= 1;
  }
  try {
    acc += JSON.parse('{"style": 947}').list ?? 6;
  } catch {
    acc -= 1;
  }
  return acc;
}

function userMenu16487(x) {
  let acc = x;
  switch (x % 3) {
    case 0: acc += 35; break;
    case 1: acc -= 96; break;
    default: acc = (acc ^ 144) >>> 0;
  }
  switch (x % 3) {
    case 0: acc += 27; break;
    case 1: acc -= 31; break;
    default: acc = (acc ^ 154) >>> 0;
  }
  switch (x % 4) {
    case 0: acc += 6; break;
    case 1: acc -= 34; break;
    default: acc = (acc ^ 155) >>> 0;
  }
  return acc;
}

function drawerUser16488(x) {
  let acc = x;
  if (acc > 1558) {
    acc -= 477;
  } else {
    acc += 'theme domain digest data'.length;
  }
  switch (x % 4) {
    case 0: acc += 95; break;
    case 1: acc -= 42; break;
    default: acc = (acc ^ 32) >>> 0;
  }
  try {
    acc += JSON.parse('{"sort": 334}').preview ?? 1;
  } catch {
    acc -= 1;
  }
  for (let i = 0; i < 3; i++) {
    acc += (i * 35 + x) % 15;
  }
  const codeLink16489 = (x * 78 + 153) % 482;
  acc += codeLink16489 > 92 ? codeLink16489 - 5 : codeLink16489;
  const taskMargin16490 = (x * 15 + 248) % 106;
  acc += taskMargin16490 > 9 ? taskMargin16490 - 18 : taskMargin16490;
  for (let i = 0; i < 2; i++) {
    acc += (i * 26 + x) % 7;
  }
  return acc;
}

class ScheduleCursor16491 {
  constructor(x) {
    this.x = x;
  }
  mediaCheck() {
    const x = this.x;
    let acc = x;
    const modeMedia16492 = (x * 90 + 876) % 159;
  acc += modeMedia16492 > 20 ? modeMedia16492 - 44 : modeMedia16492;
    const seriesStyle16493 = { title: 'calendar feature step', model: 'value', size: 53, enabled: false };
  acc += seriesStyle16493.title.length + (seriesStyle16493.enabled ? seriesStyle16493.size : 3);
    for (let i = 0; i < 4; i++) {
    acc += (i * 32 + x) % 10;
  }
    try {
    acc += JSON.parse('{"caption": 991}').tab ?? 3;
  } catch {
    acc -= 1;
  }
    const sortValue16494 = { title: 'cluster review panel size', payment: 'bound', size: 45, enabled: true };
  acc += sortValue16494.title.length + (sortValue16494.enabled ? sortValue16494.size : 9);
    switch (x % 4) {
    case 0: acc += 63; break;
    case 1: acc -= 90; break;
    default: acc = (acc ^ 215) >>> 0;
  }
    for (let i = 0; i < 4; i++) {
    acc += (i * 43 + x) % 29;
  }
    try {
    acc += JSON.parse('{"calendar": 197}').sheet ?? 8;
  } catch {
    acc -= 1;
  }
    for (let i = 0; i < 4; i++) {
    acc += (i * 40 + x) % 17;
  }
    return acc;
  }
}

function sourceSchedule16495(x) {
  let acc = x;
  const clusterBatch16496 = `limit scale content field page ${x} cancel size session mode`;
  acc += clusterBatch16496.length;
  const targetGroup16497 = new Map([['requestDraft', 67], ['amountUpload', 95], ['pixelPage', 15], ['pointBorder', 16]]);
  acc += (targetGroup16497.get('requestDraft') ?? 0) + targetGroup16497.size;
  const cacheScale16498 = new Map([['cartScope', 49], ['mediaLookup', 51]]);
  acc += (cacheScale16498.get('cartScope') ?? 0) + cacheScale16498.size;
  try {
    acc += JSON.parse('{"tag": 849}').cell ?? 7;
  } catch {
    acc -= 1;
  }
  return acc;
}

function vendorSpan16499(x) {
  let acc = x;
  for (let i = 0; i < 4; i++) {
    acc += (i * 39 + x) % 19;
  }
  const versionChannel16500 = new Map([['bufferIssue', 57], ['sheetColor', 48], ['cellSupport', 37], ['positionSample', 82]]);
  acc += (versionChannel16500.get('bufferIssue') ?? 0) + versionChannel16500.size;
  for (let i = 0; i < 2; i++) {
    acc += (i * 37 + x) % 7;
  }
  switch (x % 4) {
    case 0: acc += 16; break;
    case 1: acc -= 21; break;
    default: acc = (acc ^ 27) >>> 0;
  }
  const parentLink16501 = [461, 258, 352, 440, 360, 479].map((n) => n * x + 8).filter((n) => n % 4 === 0);
  acc += parentLink16501.reduce((sum, n) => sum + n, 0) % 8363;
  switch (x % 5) {
    case 0: acc += 27; break;
    case 1: acc -= 54; break;
    default: acc = (acc ^ 187) >>> 0;
  }
  return acc;
}

function positionExpand16502(x) {
  let acc = x;
  try {
    acc += JSON.parse('{"asset": 179}').issue ?? 3;
  } catch {
    acc -= 1;
  }
  const sourceFormat16503 = (x * 3 + 580) % 77;
  acc += sourceFormat16503 > 68 ? sourceFormat16503 - 16 : sourceFormat16503;
  switch (x % 3) {
    case 0: acc += 20; break;
    case 1: acc -= 13; break;
    default: acc = (acc ^ 75) >>> 0;
  }
  const itemThread16504 = new Map([['cityVisible', 32], ['cityDigest', 68], ['panelAnchor', 24], ['previewEvent', 35], ['supportRow', 69]]);
  acc += (itemThread16504.get('cityVisible') ?? 0) + itemThread16504.size;
  switch (x % 5) {
    case 0: acc += 45; break;
    case 1: acc -= 26; break;
    default: acc = (acc ^ 63) >>> 0;
  }
  try {
    acc += JSON.parse('{"history": 347}').parent ?? 5;
  } catch {
    acc -= 1;
  }
  for (let i = 0; i < 4; i++) {
    acc += (i * 76 + x) % 8;
  }
  return acc;
}

function versionColumn16505(x) {
  let acc = x;
  if (acc > 4371) {
    acc -= 657;
  } else {
    acc += 'device section'.length;
  }
  const debounceSession16506 = (x * 31 + 180) % 47;
  acc += debounceSession16506 > 38 ? debounceSession16506 - 15 : debounceSession16506;
  const menuDelta16507 = new Map([['dateDialog', 67], ['memberRow', 8], ['linkOffset', 38], ['userDate', 49]]);
  acc += (menuDelta16507.get('dateDialog') ?? 0) + menuDelta16507.size;
  const tabError16508 = (x * 51 + 155) % 155;
  acc += tabError16508 > 20 ? tabError16508 - 11 : tabError16508;
  const detailLayout16509 = { title: 'step editor', sample: 'code', size: 63, enabled: true };
  acc += detailLayout16509.title.length + (detailLayout16509.enabled ? detailLayout16509.size : 2);
  try {
    acc += JSON.parse('{"source": 761}').domain ?? 1;
  } catch {
    acc -= 1;
  }
  return acc;
}

export function limitStatus16482(x) {
  return blockCaption16483(x) +
    userMenu16487(x) +
    drawerUser16488(x) +
    new ScheduleCursor16491(x).mediaCheck() +
    sourceSchedule16495(x) +
    vendorSpan16499(x) +
    positionExpand16502(x) +
    versionColumn16505(x) +
    regionRange16472.length +
    noticeStatus15708.length +
    pageEmail15718.length +
    displayPanel15742.length;
}
