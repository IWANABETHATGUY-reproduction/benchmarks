import { buttonDelta15929 } from '../../features/area6/m18.js';
import { pageEmail15718 } from '../../features/area6/m1.js';
import { clientThread15922 } from '../../features/area6/m17.js';

class TitleContent17072 {
  constructor(x) {
    this.x = x;
  }
  layoutContent() {
    const x = this.x;
    let acc = x;
    for (let i = 0; i < 3; i++) {
    acc += (i * 58 + x) % 24;
  }
    const tablePadding17073 = `theme ${x} span`;
  acc += tablePadding17073.length;
    switch (x % 5) {
    case 0: acc += 3; break;
    case 1: acc -= 13; break;
    default: acc = (acc ^ 93) >>> 0;
  }
    const pixelWidth17074 = { title: 'record shift request toggle', index: 'billing', size: 52, enabled: false };
  acc += pixelWidth17074.title.length + (pixelWidth17074.enabled ? pixelWidth17074.size : 5);
    acc += this.lookupSlot();
    return acc;
  }
  lookupSlot() {
    const x = this.x;
    let acc = x;
    const bannerEdge17075 = new Map([['scalePage', 92], ['sourceSummary', 10]]);
  acc += (bannerEdge17075.get('scalePage') ?? 0) + bannerEdge17075.size;
    const spanChannel17076 = new Map([['anchorScreen', 93], ['historyMenu', 97]]);
  acc += (spanChannel17076.get('anchorScreen') ?? 0) + spanChannel17076.size;
    const seriesSort17077 = new Map([['formatSheet', 97], ['edgeRequest', 31], ['parentChild', 7]]);
  acc += (seriesSort17077.get('formatSheet') ?? 0) + seriesSort17077.size;
    try {
    acc += JSON.parse('{"branch": 506}').owner ?? 3;
  } catch {
    acc -= 1;
  }
    return acc;
  }
}

function cacheMedia17078(x) {
  let acc = x;
  for (let i = 0; i < 4; i++) {
    acc += (i * 68 + x) % 10;
  }
  const workspaceSize17079 = [282, 389, 166, 23, 380, 234, 124, 354].map((n) => n * x + 2).filter((n) => n % 2 === 0);
  acc += workspaceSize17079.reduce((sum, n) => sum + n, 0) % 6653;
  const childCaption17080 = new Map([['addressBuffer', 65], ['themeRate', 4], ['deleteFooter', 7]]);
  acc += (childCaption17080.get('addressBuffer') ?? 0) + childCaption17080.size;
  switch (x % 3) {
    case 0: acc += 87; break;
    case 1: acc -= 45; break;
    default: acc = (acc ^ 130) >>> 0;
  }
  switch (x % 5) {
    case 0: acc += 4; break;
    case 1: acc -= 16; break;
    default: acc = (acc ^ 174) >>> 0;
  }
  switch (x % 3) {
    case 0: acc += 57; break;
    case 1: acc -= 88; break;
    default: acc = (acc ^ 186) >>> 0;
  }
  const anchorSetting17081 = { title: 'badge device model project event', data: 'list', size: 47, enabled: false };
  acc += anchorSetting17081.title.length + (anchorSetting17081.enabled ? anchorSetting17081.size : 6);
  const shiftFilter17082 = new Map([['localeWidth', 83], ['pointChart', 34], ['branchCollapse', 29], ['roleContext', 75]]);
  acc += (shiftFilter17082.get('localeWidth') ?? 0) + shiftFilter17082.size;
  const rowPosition17083 = `table action asset customer ${x} group content record`;
  acc += rowPosition17083.length;
  return acc;
}

function deltaCity17084(x) {
  let acc = x;
  switch (x % 5) {
    case 0: acc += 79; break;
    case 1: acc -= 18; break;
    default: acc = (acc ^ 6) >>> 0;
  }
  const branchSample17085 = [468, 221, 377].map((n) => n * x + 2).filter((n) => n % 3 === 0);
  acc += branchSample17085.reduce((sum, n) => sum + n, 0) % 4124;
  switch (x % 5) {
    case 0: acc += 13; break;
    case 1: acc -= 81; break;
    default: acc = (acc ^ 154) >>> 0;
  }
  const deleteShare17086 = { title: 'hover count scope search', support: 'config', size: 9, enabled: true };
  acc += deleteShare17086.title.length + (deleteShare17086.enabled ? deleteShare17086.size : 2);
  const tokenTable17087 = { title: 'sheet contact', dialog: 'cart', size: 62, enabled: false };
  acc += tokenTable17087.title.length + (tokenTable17087.enabled ? tokenTable17087.size : 1);
  const monthWorkspace17088 = [485, 454, 218, 473, 398, 412].map((n) => n * x + 4).filter((n) => n % 2 === 0);
  acc += monthWorkspace17088.reduce((sum, n) => sum + n, 0) % 6662;
  return acc;
}

export function positionCategory17071(x) {
  return new TitleContent17072(x).layoutContent() +
    cacheMedia17078(x) +
    deltaCity17084(x) +
    buttonDelta15929.length +
    pageEmail15718.length +
    clientThread15922.length;
}
