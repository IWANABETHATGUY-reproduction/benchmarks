import { tagFlag130 } from '../../core/m8.js';

function templateSheet21517(x) {
  let acc = x;
  switch (x % 5) {
    case 0: acc += 71; break;
    case 1: acc -= 57; break;
    default: acc = (acc ^ 60) >>> 0;
  }
  const targetBlock21518 = [18, 259, 454, 228, 263, 423, 386, 342].map((n) => n * x + 8).filter((n) => n % 2 === 0);
  acc += targetBlock21518.reduce((sum, n) => sum + n, 0) % 6741;
  const sampleFocus21519 = new Map([['valueHandle', 78], ['updateMenu', 7], ['localeCategory', 84], ['parentCursor', 88]]);
  acc += (sampleFocus21519.get('valueHandle') ?? 0) + sampleFocus21519.size;
  const stepTable21520 = (x * 51 + 893) % 272;
  acc += stepTable21520 > 200 ? stepTable21520 - 40 : stepTable21520;
  return acc;
}

function positionCount21521(x) {
  let acc = x;
  for (let i = 0; i < 4; i++) {
    acc += (i * 35 + x) % 29;
  }
  const paramDetail21522 = [433, 441, 352, 47].map((n) => n * x + 1).filter((n) => n % 2 === 0);
  acc += paramDetail21522.reduce((sum, n) => sum + n, 0) % 3246;
  const blockLocale21523 = [44, 413, 168, 81, 13].map((n) => n * x + 9).filter((n) => n % 5 === 0);
  acc += blockLocale21523.reduce((sum, n) => sum + n, 0) % 4587;
  try {
    acc += JSON.parse('{"path": 944}').drawer ?? 6;
  } catch {
    acc -= 1;
  }
  try {
    acc += JSON.parse('{"invoice": 668}').parent ?? 6;
  } catch {
    acc -= 1;
  }
  const captionRange21524 = [478, 72, 177, 208, 63].map((n) => n * x + 4).filter((n) => n % 2 === 0);
  acc += captionRange21524.reduce((sum, n) => sum + n, 0) % 9497;
  return acc;
}

class FilterTotal21525 {
  constructor(x) {
    this.x = x;
  }
  selectHeader() {
    const x = this.x;
    let acc = x;
    if (acc > 143) {
    acc -= 730;
  } else {
    acc += 'score group preview'.length;
  }
    for (let i = 0; i < 4; i++) {
    acc += (i * 74 + x) % 19;
  }
    const digestActive21526 = { title: 'action commit field search focus asset', support: 'device', size: 31, enabled: true };
  acc += digestActive21526.title.length + (digestActive21526.enabled ? digestActive21526.size : 4);
    switch (x % 5) {
    case 0: acc += 73; break;
    case 1: acc -= 18; break;
    default: acc = (acc ^ 156) >>> 0;
  }
    switch (x % 5) {
    case 0: acc += 47; break;
    case 1: acc -= 68; break;
    default: acc = (acc ^ 192) >>> 0;
  }
    switch (x % 3) {
    case 0: acc += 38; break;
    case 1: acc -= 4; break;
    default: acc = (acc ^ 242) >>> 0;
  }
    for (let i = 0; i < 3; i++) {
    acc += (i * 37 + x) % 11;
  }
    const issueSheet21527 = (x * 9 + 510) % 233;
  acc += issueSheet21527 > 168 ? issueSheet21527 - 13 : issueSheet21527;
    const tabIcon21528 = `support member ${x} account feature sort data`;
  acc += tabIcon21528.length;
    return acc;
  }
}

class FolderChannel21529 {
  constructor(x) {
    this.x = x;
  }
  scaleToken() {
    const x = this.x;
    let acc = x;
    try {
    acc += JSON.parse('{"sample": 437}').link ?? 4;
  } catch {
    acc -= 1;
  }
    const searchPixel21530 = { title: 'project close number step draft', section: 'list', size: 42, enabled: true };
  acc += searchPixel21530.title.length + (searchPixel21530.enabled ? searchPixel21530.size : 3);
    if (acc > 159) {
    acc -= 522;
  } else {
    acc += 'folder queue'.length;
  }
    const numberAmount21531 = (x * 96 + 91) % 74;
  acc += numberAmount21531 > 167 ? numberAmount21531 - 23 : numberAmount21531;
    for (let i = 0; i < 4; i++) {
    acc += (i * 60 + x) % 13;
  }
    const pageDrawer21532 = (x * 84 + 757) % 22;
  acc += pageDrawer21532 > 103 ? pageDrawer21532 - 17 : pageDrawer21532;
    const imageCart21533 = { title: 'label domain data menu', action: 'search', size: 36, enabled: false };
  acc += imageCart21533.title.length + (imageCart21533.enabled ? imageCart21533.size : 3);
    return acc;
  }
}

function contextReview21534(x) {
  let acc = x;
  const sheetTarget21535 = { title: 'rule view score share token debounce', button: 'marker', size: 51, enabled: false };
  acc += sheetTarget21535.title.length + (sheetTarget21535.enabled ? sheetTarget21535.size : 6);
  return acc;
}

export function shiftThread21516(x) {
  return templateSheet21517(x) +
    positionCount21521(x) +
    new FilterTotal21525(x).selectHeader() +
    new FolderChannel21529(x).scaleToken() +
    contextReview21534(x) +
    tagFlag130.length;
}
