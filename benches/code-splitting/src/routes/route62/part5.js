import { fileColor14756 } from './part6.js';
import { toggleStep14000 } from '../../features/area5/m0.js';
import { rateCluster14014 } from '../../features/area5/m2.js';

class CityDate14765 {
  constructor(x) {
    this.x = x;
  }
  shadowMessage() {
    const x = this.x;
    let acc = x;
    const handleChannel14766 = (x * 5 + 349) % 141;
  acc += handleChannel14766 > 86 ? handleChannel14766 - 42 : handleChannel14766;
    const checkCustomer14767 = new Map([['dataAnchor', 9], ['historyPosition', 86]]);
  acc += (checkCustomer14767.get('dataAnchor') ?? 0) + checkCustomer14767.size;
    try {
    acc += JSON.parse('{"calendar": 846}').user ?? 6;
  } catch {
    acc -= 1;
  }
    acc += this.captionFocus();
    return acc;
  }
  captionFocus() {
    const x = this.x;
    let acc = x;
    try {
    acc += JSON.parse('{"buffer": 842}').invoice ?? 2;
  } catch {
    acc -= 1;
  }
    try {
    acc += JSON.parse('{"image": 668}').header ?? 7;
  } catch {
    acc -= 1;
  }
    switch (x % 3) {
    case 0: acc += 44; break;
    case 1: acc -= 92; break;
    default: acc = (acc ^ 123) >>> 0;
  }
    return acc;
  }
}

function heightPixel14768(x) {
  let acc = x;
  const auditBilling14769 = (x * 49 + 51) % 28;
  acc += auditBilling14769 > 152 ? auditBilling14769 - 3 : auditBilling14769;
  const footerAddress14770 = new Map([['positionExport', 16], ['badgeCursor', 88]]);
  acc += (footerAddress14770.get('positionExport') ?? 0) + footerAddress14770.size;
  const scaleAsset14771 = new Map([['dashboardAccount', 22], ['emailScreen', 78], ['folderHistory', 45], ['cityList', 93], ['progressEdge', 28]]);
  acc += (scaleAsset14771.get('dashboardAccount') ?? 0) + scaleAsset14771.size;
  return acc;
}

class OptionInput14772 {
  constructor(x) {
    this.x = x;
  }
  titleActive() {
    const x = this.x;
    let acc = x;
    if (acc > 4562) {
    acc -= 545;
  } else {
    acc += 'queue record panel confirm'.length;
  }
    acc += this.sourceBranch();
    return acc;
  }
  sourceBranch() {
    const x = this.x;
    let acc = x;
    const periodBorder14773 = [265, 220, 277, 466, 443, 14, 349, 28].map((n) => n * x + 5).filter((n) => n % 4 === 0);
  acc += periodBorder14773.reduce((sum, n) => sum + n, 0) % 3121;
    return acc;
  }
}

export function exportFormat14764(x) {
  return new CityDate14765(x).shadowMessage() +
    heightPixel14768(x) +
    new OptionInput14772(x).titleActive() +
    fileColor14756.length +
    toggleStep14000.length +
    rateCluster14014.length;
}
