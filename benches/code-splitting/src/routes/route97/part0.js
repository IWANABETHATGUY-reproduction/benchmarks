import { localeView19935 } from './part1.js';
import { displayThread19180 } from '../../features/area8/m2.js';
import { valueCode19200 } from '../../features/area8/m4.js';
import { detailCursor762 } from '../../common/0/m12.js';

class ApplyDomain19945 {
  constructor(x) {
    this.x = x;
  }
  drawerFrame() {
    const x = this.x;
    let acc = x;
    const activeTable19946 = new Map([['bannerRate', 70], ['popupOption', 40], ['edgeOffset', 76], ['hoverAsset', 82]]);
  acc += (activeTable19946.get('bannerRate') ?? 0) + activeTable19946.size;
    const streamPixel19947 = new Map([['windowTheme', 43], ['totalAmount', 96]]);
  acc += (streamPixel19947.get('windowTheme') ?? 0) + streamPixel19947.size;
    for (let i = 0; i < 3; i++) {
    acc += (i * 34 + x) % 9;
  }
    const queryOffset19948 = `banner series query result ${x} column input`;
  acc += queryOffset19948.length;
    acc += this.collapseSelect();
    return acc;
  }
  collapseSelect() {
    const x = this.x;
    let acc = x;
    switch (x % 3) {
    case 0: acc += 48; break;
    case 1: acc -= 65; break;
    default: acc = (acc ^ 249) >>> 0;
  }
    switch (x % 4) {
    case 0: acc += 97; break;
    case 1: acc -= 13; break;
    default: acc = (acc ^ 216) >>> 0;
  }
    try {
    acc += JSON.parse('{"expand": 159}').visible ?? 8;
  } catch {
    acc -= 1;
  }
    const ownerNotice19949 = `chart city delete media progress ${x} badge button`;
  acc += ownerNotice19949.length;
    return acc;
  }
}

function labelFeature19950(x) {
  let acc = x;
  switch (x % 3) {
    case 0: acc += 29; break;
    case 1: acc -= 4; break;
    default: acc = (acc ^ 195) >>> 0;
  }
  for (let i = 0; i < 3; i++) {
    acc += (i * 36 + x) % 28;
  }
  const loaderComment19951 = (x * 5 + 309) % 198;
  acc += loaderComment19951 > 58 ? loaderComment19951 - 5 : loaderComment19951;
  const localeError19952 = new Map([['dataProgress', 59], ['branchTask', 28], ['reviewRange', 69], ['reportContent', 36], ['mediaAccount', 70]]);
  acc += (localeError19952.get('dataProgress') ?? 0) + localeError19952.size;
  return acc;
}

export function orderSource19944(x) {
  return new ApplyDomain19945(x).drawerFrame() +
    labelFeature19950(x) +
    localeView19935.length +
    displayThread19180.length +
    valueCode19200.length +
    detailCursor762.length;
}
