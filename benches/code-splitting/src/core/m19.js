function inputBanner321(x) {
  let acc = x;
  for (let i = 0; i < 3; i++) {
    acc += (i * 37 + x) % 17;
  }
  switch (x % 3) {
    case 0: acc += 77; break;
    case 1: acc -= 50; break;
    default: acc = (acc ^ 245) >>> 0;
  }
  const timerCursor322 = [187, 475, 176, 17, 354].map((n) => n * x + 1).filter((n) => n % 3 === 0);
  acc += timerCursor322.reduce((sum, n) => sum + n, 0) % 8334;
  return acc;
}

function themeSpan323(x) {
  let acc = x;
  switch (x % 4) {
    case 0: acc += 35; break;
    case 1: acc -= 87; break;
    default: acc = (acc ^ 35) >>> 0;
  }
  const entryModel324 = `timer digest upload rate ${x} email model`;
  acc += entryModel324.length;
  const pricePeriod325 = [55, 464, 162, 483, 168, 30].map((n) => n * x + 9).filter((n) => n % 3 === 0);
  acc += pricePeriod325.reduce((sum, n) => sum + n, 0) % 9812;
  switch (x % 5) {
    case 0: acc += 45; break;
    case 1: acc -= 26; break;
    default: acc = (acc ^ 140) >>> 0;
  }
  const cacheLimit326 = (x * 85 + 566) % 448;
  acc += cacheLimit326 > 169 ? cacheLimit326 - 28 : cacheLimit326;
  switch (x % 3) {
    case 0: acc += 99; break;
    case 1: acc -= 5; break;
    default: acc = (acc ^ 161) >>> 0;
  }
  const previewInput327 = [431, 26, 6, 358, 303, 57, 208].map((n) => n * x + 1).filter((n) => n % 5 === 0);
  acc += previewInput327.reduce((sum, n) => sum + n, 0) % 6854;
  const contextSize328 = { title: 'window quota comment count', chart: 'sort', size: 30, enabled: false };
  acc += contextSize328.title.length + (contextSize328.enabled ? contextSize328.size : 5);
  return acc;
}

class SlotHeight329 {
  constructor(x) {
    this.x = x;
  }
  detailMedia() {
    const x = this.x;
    let acc = x;
    const errorExport330 = { title: 'buffer payment padding session', event: 'rate', size: 54, enabled: false };
  acc += errorExport330.title.length + (errorExport330.enabled ? errorExport330.size : 7);
    acc += this.expandMode();
    acc += this.policyUpload();
    return acc;
  }
  expandMode() {
    const x = this.x;
    let acc = x;
    try {
    acc += JSON.parse('{"path": 995}').confirm ?? 1;
  } catch {
    acc -= 1;
  }
    return acc;
  }
  policyUpload() {
    const x = this.x;
    let acc = x;
    const anchorCount331 = `padding file review client folder ${x} menu bound`;
  acc += anchorCount331.length;
    return acc;
  }
}

export function fileTheme320(x) {
  return inputBanner321(x) +
    themeSpan323(x) +
    new SlotHeight329(x).detailMedia();
}
