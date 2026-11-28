import { parseISO as dfParseISO, format as dfFormat, eachDayOfInterval as dfEachDayOfInterval } from 'date-fns';
import { clientDevice24977 } from './m22.js';
import { auditLimit0 } from '../../core/m0.js';

class PreviewPoint25054 {
  constructor(x) {
    this.x = x;
  }
  optionCalendar() {
    const x = this.x;
    let acc = x;
    const folderActive25055 = `amount preview ${x} item tag`;
  acc += folderActive25055.length;
    acc += this.boundPanel();
    acc += this.tooltipAsset();
    return acc;
  }
  boundPanel() {
    const x = this.x;
    let acc = x;
    const fieldCommit25056 = [217, 1, 119, 344, 420, 346, 364, 299].map((n) => n * x + 5).filter((n) => n % 2 === 0);
  acc += fieldCommit25056.reduce((sum, n) => sum + n, 0) % 488;
    return acc;
  }
  tooltipAsset() {
    const x = this.x;
    let acc = x;
    switch (x % 4) {
    case 0: acc += 26; break;
    case 1: acc -= 4; break;
    default: acc = (acc ^ 146) >>> 0;
  }
    return acc;
  }
}

function styleColor25057(x) {
  let acc = x;
  if (acc > 3469) {
    acc -= 492;
  } else {
    acc += 'group'.length;
  }
  const sheetFile25058 = (x * 91 + 417) % 45;
  acc += sheetFile25058 > 85 ? sheetFile25058 - 29 : sheetFile25058;
  if (acc > 517) {
    acc -= 493;
  } else {
    acc += 'dashboard cursor bound'.length;
  }
  if (acc > 2922) {
    acc -= 981;
  } else {
    acc += 'history editor timer filter'.length;
  }
  return acc;
}

export function modelMode25053(x) {
  return new PreviewPoint25054(x).optionCalendar() +
    styleColor25057(x) +
    dfParseISO.length +
    dfFormat.length +
    dfEachDayOfInterval.length +
    clientDevice24977.length +
    auditLimit0.length;
}
