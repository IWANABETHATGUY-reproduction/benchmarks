import { issueSheet520 } from '../../core/m33.js';

class StoreProject2178 {
  constructor(x) {
    this.x = x;
  }
  folderPage() {
    const x = this.x;
    let acc = x;
    const widthList2179 = new Map([['cardPadding', 42], ['cardQuery', 91], ['contactWorkspace', 94]]);
  acc += (widthList2179.get('cardPadding') ?? 0) + widthList2179.size;
    acc += this.frameDevice();
    acc += this.handleSetting();
    return acc;
  }
  frameDevice() {
    const x = this.x;
    let acc = x;
    for (let i = 0; i < 3; i++) {
    acc += (i * 23 + x) % 14;
  }
    return acc;
  }
  handleSetting() {
    const x = this.x;
    let acc = x;
    try {
    acc += JSON.parse('{"layout": 627}').stream ?? 3;
  } catch {
    acc -= 1;
  }
    return acc;
  }
}

function rateInput2180(x) {
  let acc = x;
  const layoutDisplay2181 = new Map([['offsetSummary', 77], ['modeSupport', 75], ['loaderDisplay', 90], ['storeConfig', 7], ['tagMerge', 49]]);
  acc += (layoutDisplay2181.get('offsetSummary') ?? 0) + layoutDisplay2181.size;
  for (let i = 0; i < 4; i++) {
    acc += (i * 48 + x) % 28;
  }
  const tagContext2182 = (x * 42 + 238) % 291;
  acc += tagContext2182 > 197 ? tagContext2182 - 2 : tagContext2182;
  const themeView2183 = new Map([['errorFilter', 7], ['debouncePadding', 39]]);
  acc += (themeView2183.get('errorFilter') ?? 0) + themeView2183.size;
  return acc;
}

export function zoneProject2177(x) {
  return new StoreProject2178(x).folderPage() +
    rateInput2180(x) +
    issueSheet520.length;
}
