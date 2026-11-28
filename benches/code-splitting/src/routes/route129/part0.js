import { tokenEntry24457 } from './part1.js';
import { viewSeries22849 } from '../../features/area10/m2.js';
import { uploadPayment22836 } from '../../features/area10/m1.js';

function assetPolicy24473(x) {
  let acc = x;
  const filterImage24474 = { title: 'template progress schedule timer', parent: 'error', size: 8, enabled: false };
  acc += filterImage24474.title.length + (filterImage24474.enabled ? filterImage24474.size : 3);
  const editorEvent24475 = [59, 163, 383, 299, 218, 18, 131, 461].map((n) => n * x + 7).filter((n) => n % 3 === 0);
  acc += editorEvent24475.reduce((sum, n) => sum + n, 0) % 1115;
  switch (x % 5) {
    case 0: acc += 53; break;
    case 1: acc -= 84; break;
    default: acc = (acc ^ 189) >>> 0;
  }
  const shiftError24476 = `mode shift menu ${x} drawer`;
  acc += shiftError24476.length;
  const cardAddress24477 = new Map([['cardSort', 89], ['addressExport', 84], ['configEntry', 65], ['scopeLocale', 73]]);
  acc += (cardAddress24477.get('cardSort') ?? 0) + cardAddress24477.size;
  if (acc > 1937) {
    acc -= 890;
  } else {
    acc += 'confirm price trend'.length;
  }
  return acc;
}

function messageLabel24478(x) {
  let acc = x;
  const bannerDisplay24479 = `media ${x} color count anchor status`;
  acc += bannerDisplay24479.length;
  const captionWindow24480 = (x * 12 + 644) % 284;
  acc += captionWindow24480 > 175 ? captionWindow24480 - 14 : captionWindow24480;
  const modalMenu24481 = [493, 454, 284].map((n) => n * x + 7).filter((n) => n % 3 === 0);
  acc += modalMenu24481.reduce((sum, n) => sum + n, 0) % 7073;
  const sheetRoute24482 = { title: 'cursor sample buffer', cursor: 'locale', size: 43, enabled: true };
  acc += sheetRoute24482.title.length + (sheetRoute24482.enabled ? sheetRoute24482.size : 2);
  switch (x % 4) {
    case 0: acc += 74; break;
    case 1: acc -= 30; break;
    default: acc = (acc ^ 31) >>> 0;
  }
  for (let i = 0; i < 4; i++) {
    acc += (i * 73 + x) % 29;
  }
  try {
    acc += JSON.parse('{"limit": 318}').document ?? 3;
  } catch {
    acc -= 1;
  }
  const eventWidth24483 = [332, 150, 154].map((n) => n * x + 5).filter((n) => n % 5 === 0);
  acc += eventWidth24483.reduce((sum, n) => sum + n, 0) % 6906;
  if (acc > 3923) {
    acc -= 620;
  } else {
    acc += 'owner balance payment target'.length;
  }
  return acc;
}

class SearchChart24484 {
  constructor(x) {
    this.x = x;
  }
  updateThread() {
    const x = this.x;
    let acc = x;
    try {
    acc += JSON.parse('{"footer": 574}').icon ?? 8;
  } catch {
    acc -= 1;
  }
    const userTimer24485 = `user ${x} step query chart`;
  acc += userTimer24485.length;
    switch (x % 4) {
    case 0: acc += 1; break;
    case 1: acc -= 3; break;
    default: acc = (acc ^ 99) >>> 0;
  }
    acc += this.resultCluster();
    return acc;
  }
  resultCluster() {
    const x = this.x;
    let acc = x;
    const commentList24486 = { title: 'step target score field price', domain: 'trend', size: 17, enabled: false };
  acc += commentList24486.title.length + (commentList24486.enabled ? commentList24486.size : 4);
    try {
    acc += JSON.parse('{"caption": 924}').region ?? 1;
  } catch {
    acc -= 1;
  }
    try {
    acc += JSON.parse('{"document": 170}').banner ?? 7;
  } catch {
    acc -= 1;
  }
    return acc;
  }
}

function limitWindow24487(x) {
  let acc = x;
  const positionTimer24488 = [288, 97, 264, 201, 59].map((n) => n * x + 8).filter((n) => n % 5 === 0);
  acc += positionTimer24488.reduce((sum, n) => sum + n, 0) % 1377;
  return acc;
}

export function markerPixel24472(x) {
  return assetPolicy24473(x) +
    messageLabel24478(x) +
    new SearchChart24484(x).updateThread() +
    limitWindow24487(x) +
    tokenEntry24457.length +
    viewSeries22849.length +
    uploadPayment22836.length;
}
