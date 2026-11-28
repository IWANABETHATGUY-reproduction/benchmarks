import { auditProfile6134 } from './part0.js';
import { expandFeature24 } from '../../core/m2.js';

class BlockTimer6151 {
  constructor(x) {
    this.x = x;
  }
  spanView() {
    const x = this.x;
    let acc = x;
    const sourceTable6152 = [154, 152, 420, 379, 105, 26].map((n) => n * x + 1).filter((n) => n % 3 === 0);
  acc += sourceTable6152.reduce((sum, n) => sum + n, 0) % 1133;
    const pixelDocument6153 = `store month ${x} range option card`;
  acc += pixelDocument6153.length;
    const pageRow6154 = [233, 230, 372, 13, 282, 329, 39, 304].map((n) => n * x + 9).filter((n) => n % 4 === 0);
  acc += pageRow6154.reduce((sum, n) => sum + n, 0) % 3201;
    for (let i = 0; i < 3; i++) {
    acc += (i * 29 + x) % 22;
  }
    const projectMember6155 = (x * 71 + 206) % 408;
  acc += projectMember6155 > 197 ? projectMember6155 - 8 : projectMember6155;
    try {
    acc += JSON.parse('{"flag": 761}').cart ?? 6;
  } catch {
    acc -= 1;
  }
    return acc;
  }
}

function actionNotice6156(x) {
  let acc = x;
  const themeCount6157 = `role ${x} number feature tab`;
  acc += themeCount6157.length;
  switch (x % 3) {
    case 0: acc += 6; break;
    case 1: acc -= 11; break;
    default: acc = (acc ^ 237) >>> 0;
  }
  if (acc > 1083) {
    acc -= 242;
  } else {
    acc += 'domain status hidden'.length;
  }
  return acc;
}

export function primaryLimit6150(x) {
  return new BlockTimer6151(x).spanView() +
    actionNotice6156(x) +
    auditProfile6134.length +
    expandFeature24.length;
}

export default function render(x) {
  return primaryLimit6150(x);
}
