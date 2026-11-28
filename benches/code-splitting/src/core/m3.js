import { sizeCell8 } from './m1.js';

function scoreEdge54(x) {
  let acc = x;
  switch (x % 5) {
    case 0: acc += 6; break;
    case 1: acc -= 45; break;
    default: acc = (acc ^ 202) >>> 0;
  }
  const planQueue55 = new Map([['customerPicker', 28], ['digestQuery', 79], ['paymentZone', 21], ['resultValue', 5], ['sectionCard', 16]]);
  acc += (planQueue55.get('customerPicker') ?? 0) + planQueue55.size;
  try {
    acc += JSON.parse('{"sheet": 357}').link ?? 8;
  } catch {
    acc -= 1;
  }
  if (acc > 1095) {
    acc -= 862;
  } else {
    acc += 'width width'.length;
  }
  const titleImage56 = [250, 77, 473, 180, 197, 202, 162].map((n) => n * x + 6).filter((n) => n % 2 === 0);
  acc += titleImage56.reduce((sum, n) => sum + n, 0) % 3517;
  switch (x % 3) {
    case 0: acc += 88; break;
    case 1: acc -= 53; break;
    default: acc = (acc ^ 20) >>> 0;
  }
  return acc;
}

function shadowMerge57(x) {
  let acc = x;
  for (let i = 0; i < 3; i++) {
    acc += (i * 48 + x) % 13;
  }
  const priceContext58 = `close ${x} store`;
  acc += priceContext58.length;
  const clientDebounce59 = { title: 'border apply', payment: 'status', size: 12, enabled: false };
  acc += clientDebounce59.title.length + (clientDebounce59.enabled ? clientDebounce59.size : 6);
  return acc;
}

class BlockClient60 {
  constructor(x) {
    this.x = x;
  }
  editorIssue() {
    const x = this.x;
    let acc = x;
    const cellDisplay61 = [379, 404, 415, 226, 176, 67].map((n) => n * x + 3).filter((n) => n % 4 === 0);
  acc += cellDisplay61.reduce((sum, n) => sum + n, 0) % 4533;
    switch (x % 3) {
    case 0: acc += 63; break;
    case 1: acc -= 18; break;
    default: acc = (acc ^ 249) >>> 0;
  }
    if (acc > 2770) {
    acc -= 363;
  } else {
    acc += 'icon shadow token code'.length;
  }
    acc += this.colorComment();
    return acc;
  }
  colorComment() {
    const x = this.x;
    let acc = x;
    const badgeEmail62 = { title: 'param feature client marker email size', cart: 'border', size: 58, enabled: false };
  acc += badgeEmail62.title.length + (badgeEmail62.enabled ? badgeEmail62.size : 5);
    const hoverLocale63 = { title: 'border month icon dashboard cell', route: 'update', size: 51, enabled: false };
  acc += hoverLocale63.title.length + (hoverLocale63.enabled ? hoverLocale63.size : 5);
    const spanUser64 = new Map([['optionDigest', 58], ['heightMedia', 72], ['badgeEmail', 14], ['dataPlan', 19], ['targetTab', 6]]);
  acc += (spanUser64.get('optionDigest') ?? 0) + spanUser64.size;
    return acc;
  }
}

class UserChart65 {
  constructor(x) {
    this.x = x;
  }
  eventHeader() {
    const x = this.x;
    let acc = x;
    const sectionProgress66 = [232, 131, 380, 204, 466, 183, 262].map((n) => n * x + 5).filter((n) => n % 4 === 0);
  acc += sectionProgress66.reduce((sum, n) => sum + n, 0) % 2066;
    const optionTheme67 = { title: 'dialog client window model policy', update: 'height', size: 45, enabled: false };
  acc += optionTheme67.title.length + (optionTheme67.enabled ? optionTheme67.size : 7);
    acc += this.captionHeader();
    return acc;
  }
  captionHeader() {
    const x = this.x;
    let acc = x;
    if (acc > 2430) {
    acc -= 416;
  } else {
    acc += 'offset'.length;
  }
    const numberScore68 = [63, 364, 216, 322, 459, 350].map((n) => n * x + 6).filter((n) => n % 4 === 0);
  acc += numberScore68.reduce((sum, n) => sum + n, 0) % 9127;
    return acc;
  }
}

export function confirmSlot53(x) {
  return scoreEdge54(x) +
    shadowMerge57(x) +
    new BlockClient60(x).editorIssue() +
    new UserChart65(x).eventHeader() +
    sizeCell8.length;
}
