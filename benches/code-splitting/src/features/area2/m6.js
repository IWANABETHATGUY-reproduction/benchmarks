import { displayBound8902 } from './m1.js';
import { sizeCell8 } from '../../core/m1.js';

function reportCollapse8992(x) {
  let acc = x;
  for (let i = 0; i < 2; i++) {
    acc += (i * 14 + x) % 21;
  }
  try {
    acc += JSON.parse('{"rule": 536}').dashboard ?? 3;
  } catch {
    acc -= 1;
  }
  try {
    acc += JSON.parse('{"bound": 992}').entry ?? 8;
  } catch {
    acc -= 1;
  }
  const profileSource8993 = [347, 272, 497, 79, 346, 196, 74, 272].map((n) => n * x + 8).filter((n) => n % 5 === 0);
  acc += profileSource8993.reduce((sum, n) => sum + n, 0) % 5065;
  switch (x % 5) {
    case 0: acc += 73; break;
    case 1: acc -= 41; break;
    default: acc = (acc ^ 7) >>> 0;
  }
  try {
    acc += JSON.parse('{"row": 52}').issue ?? 2;
  } catch {
    acc -= 1;
  }
  if (acc > 1294) {
    acc -= 517;
  } else {
    acc += 'client period city'.length;
  }
  const spanTrack8994 = { title: 'address index version', height: 'media', size: 34, enabled: false };
  acc += spanTrack8994.title.length + (spanTrack8994.enabled ? spanTrack8994.size : 4);
  return acc;
}

function queueSource8995(x) {
  let acc = x;
  for (let i = 0; i < 4; i++) {
    acc += (i * 15 + x) % 29;
  }
  const commentGroup8996 = `block image scope padding ${x} track number commit drawer`;
  acc += commentGroup8996.length;
  const ticketAddress8997 = (x * 73 + 198) % 233;
  acc += ticketAddress8997 > 112 ? ticketAddress8997 - 46 : ticketAddress8997;
  switch (x % 5) {
    case 0: acc += 44; break;
    case 1: acc -= 96; break;
    default: acc = (acc ^ 172) >>> 0;
  }
  const bannerPolicy8998 = `table position mode timer ${x} field sample chart`;
  acc += bannerPolicy8998.length;
  const priceScale8999 = { title: 'session item total', width: 'picker', size: 11, enabled: true };
  acc += priceScale8999.title.length + (priceScale8999.enabled ? priceScale8999.size : 7);
  switch (x % 5) {
    case 0: acc += 78; break;
    case 1: acc -= 54; break;
    default: acc = (acc ^ 96) >>> 0;
  }
  switch (x % 5) {
    case 0: acc += 23; break;
    case 1: acc -= 17; break;
    default: acc = (acc ^ 214) >>> 0;
  }
  return acc;
}

function activeCity9000(x) {
  let acc = x;
  for (let i = 0; i < 4; i++) {
    acc += (i * 23 + x) % 30;
  }
  const templateNotice9001 = new Map([['collapseShare', 41], ['cacheWorkspace', 7], ['regionAddress', 21]]);
  acc += (templateNotice9001.get('collapseShare') ?? 0) + templateNotice9001.size;
  switch (x % 5) {
    case 0: acc += 2; break;
    case 1: acc -= 80; break;
    default: acc = (acc ^ 5) >>> 0;
  }
  return acc;
}

class CloseButton9002 {
  constructor(x) {
    this.x = x;
  }
  pickerAction() {
    const x = this.x;
    let acc = x;
    switch (x % 5) {
    case 0: acc += 89; break;
    case 1: acc -= 2; break;
    default: acc = (acc ^ 116) >>> 0;
  }
    const tableVisible9003 = `shadow panel ${x} code`;
  acc += tableVisible9003.length;
    const debounceAddress9004 = `shadow parent image issue dialog ${x} page code request role`;
  acc += debounceAddress9004.length;
    try {
    acc += JSON.parse('{"anchor": 943}').zone ?? 1;
  } catch {
    acc -= 1;
  }
    try {
    acc += JSON.parse('{"buffer": 267}').shift ?? 1;
  } catch {
    acc -= 1;
  }
    const handleExpand9005 = (x * 76 + 314) % 88;
  acc += handleExpand9005 > 167 ? handleExpand9005 - 28 : handleExpand9005;
    const closeCity9006 = `project metric invoice ${x} hidden document quota device`;
  acc += closeCity9006.length;
    return acc;
  }
}

function routeInvoice9007(x) {
  let acc = x;
  try {
    acc += JSON.parse('{"cursor": 28}').rule ?? 7;
  } catch {
    acc -= 1;
  }
  for (let i = 0; i < 3; i++) {
    acc += (i * 34 + x) % 19;
  }
  const menuColumn9008 = new Map([['formatBatch', 24], ['sourceDigest', 58]]);
  acc += (menuColumn9008.get('formatBatch') ?? 0) + menuColumn9008.size;
  const featureMedia9009 = { title: 'setting model progress', image: 'parent', size: 34, enabled: true };
  acc += featureMedia9009.title.length + (featureMedia9009.enabled ? featureMedia9009.size : 4);
  const themeCard9010 = new Map([['childPreview', 86], ['drawerScale', 93], ['progressSlot', 52], ['edgeInvoice', 42]]);
  acc += (themeCard9010.get('childPreview') ?? 0) + themeCard9010.size;
  return acc;
}

export function positionLink8991(x) {
  return reportCollapse8992(x) +
    queueSource8995(x) +
    activeCity9000(x) +
    new CloseButton9002(x).pickerAction() +
    routeInvoice9007(x) +
    displayBound8902.length +
    sizeCell8.length;
}
