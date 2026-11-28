import { dataWindow18259 } from './part1.js';
import { timerCard17569 } from '../../features/area7/m4.js';
import { footerUpdate17591 } from '../../features/area7/m6.js';
import { templateRow17466 } from '../../features/area7/m0.js';
import { themeAmount17527 } from '../../features/area7/m3.js';
import { scopeReview678 } from '../../common/0/m7.js';
import { cursorToken87 } from '../../core/m5.js';

class DeleteRegion18267 {
  constructor(x) {
    this.x = x;
  }
  trendIssue() {
    const x = this.x;
    let acc = x;
    switch (x % 5) {
    case 0: acc += 7; break;
    case 1: acc -= 89; break;
    default: acc = (acc ^ 206) >>> 0;
  }
    const detailPixel18268 = (x * 40 + 852) % 397;
  acc += detailPixel18268 > 130 ? detailPixel18268 - 46 : detailPixel18268;
    const debounceSize18269 = new Map([['labelHidden', 25], ['summaryUpdate', 31], ['sectionPrice', 15], ['paymentLimit', 28], ['storeAnchor', 35]]);
  acc += (debounceSize18269.get('labelHidden') ?? 0) + debounceSize18269.size;
    const shadowContext18270 = (x * 80 + 855) % 217;
  acc += shadowContext18270 > 154 ? shadowContext18270 - 28 : shadowContext18270;
    acc += this.detailScreen();
    return acc;
  }
  detailScreen() {
    const x = this.x;
    let acc = x;
    const parentTrack18271 = [205, 37, 127].map((n) => n * x + 4).filter((n) => n % 4 === 0);
  acc += parentTrack18271.reduce((sum, n) => sum + n, 0) % 6331;
    const applyShift18272 = [234, 360, 403, 117, 419, 202].map((n) => n * x + 8).filter((n) => n % 2 === 0);
  acc += applyShift18272.reduce((sum, n) => sum + n, 0) % 3561;
    const documentBuffer18273 = (x * 74 + 790) % 399;
  acc += documentBuffer18273 > 142 ? documentBuffer18273 - 23 : documentBuffer18273;
    try {
    acc += JSON.parse('{"item": 824}').card ?? 3;
  } catch {
    acc -= 1;
  }
    return acc;
  }
}

function trendPolicy18274(x) {
  let acc = x;
  if (acc > 1155) {
    acc -= 463;
  } else {
    acc += 'panel notice'.length;
  }
  const modalAnchor18275 = (x * 36 + 81) % 44;
  acc += modalAnchor18275 > 43 ? modalAnchor18275 - 15 : modalAnchor18275;
  const trackVisible18276 = new Map([['toggleMode', 93], ['commentBatch', 74]]);
  acc += (trackVisible18276.get('toggleMode') ?? 0) + trackVisible18276.size;
  return acc;
}

export function dateCaption18266(x) {
  return new DeleteRegion18267(x).trendIssue() +
    trendPolicy18274(x) +
    dataWindow18259.length +
    timerCard17569.length +
    footerUpdate17591.length +
    templateRow17466.length +
    themeAmount17527.length +
    scopeReview678.length +
    cursorToken87.length;
}
