import { titleOffset7584 } from '../../features/area1/m15.js';
import { paddingLabel7601 } from '../../features/area1/m17.js';
import { screenAnchor645 } from '../../common/0/m2.js';
import { clientSize405 } from '../../core/m24.js';

function scaleExpand8196(x) {
  let acc = x;
  try {
    acc += JSON.parse('{"check": 73}').folder ?? 8;
  } catch {
    acc -= 1;
  }
  switch (x % 5) {
    case 0: acc += 37; break;
    case 1: acc -= 70; break;
    default: acc = (acc ^ 255) >>> 0;
  }
  const applyUpdate8197 = (x * 15 + 331) % 193;
  acc += applyUpdate8197 > 85 ? applyUpdate8197 - 50 : applyUpdate8197;
  const periodCaption8198 = (x * 92 + 460) % 370;
  acc += periodCaption8198 > 184 ? periodCaption8198 - 28 : periodCaption8198;
  return acc;
}

function scoreIcon8199(x) {
  let acc = x;
  switch (x % 4) {
    case 0: acc += 98; break;
    case 1: acc -= 63; break;
    default: acc = (acc ^ 196) >>> 0;
  }
  const zoneBatch8200 = new Map([['streamScope', 78], ['regionStep', 77], ['paymentImage', 39], ['scaleDetail', 51], ['bannerLimit', 32]]);
  acc += (zoneBatch8200.get('streamScope') ?? 0) + zoneBatch8200.size;
  try {
    acc += JSON.parse('{"order": 333}').color ?? 6;
  } catch {
    acc -= 1;
  }
  for (let i = 0; i < 2; i++) {
    acc += (i * 63 + x) % 7;
  }
  switch (x % 5) {
    case 0: acc += 94; break;
    case 1: acc -= 67; break;
    default: acc = (acc ^ 226) >>> 0;
  }
  return acc;
}

function filterDetail8201(x) {
  let acc = x;
  for (let i = 0; i < 4; i++) {
    acc += (i * 73 + x) % 11;
  }
  const paddingVisible8202 = [99, 265, 145].map((n) => n * x + 2).filter((n) => n % 2 === 0);
  acc += paddingVisible8202.reduce((sum, n) => sum + n, 0) % 601;
  for (let i = 0; i < 4; i++) {
    acc += (i * 48 + x) % 26;
  }
  return acc;
}

function ownerScreen8203(x) {
  let acc = x;
  const spanAudit8204 = (x * 43 + 35) % 34;
  acc += spanAudit8204 > 31 ? spanAudit8204 - 42 : spanAudit8204;
  const branchLink8205 = `panel ${x} sort height slot focus account`;
  acc += branchLink8205.length;
  const planPolicy8206 = `progress content rate anchor ${x} report contact buffer order balance`;
  acc += planPolicy8206.length;
  const focusTheme8207 = (x * 30 + 273) % 331;
  acc += focusTheme8207 > 29 ? focusTheme8207 - 2 : focusTheme8207;
  return acc;
}

class LabelVisible8208 {
  constructor(x) {
    this.x = x;
  }
  taskRegion() {
    const x = this.x;
    let acc = x;
    const tabDocument8209 = [463, 467, 307, 298].map((n) => n * x + 6).filter((n) => n % 5 === 0);
  acc += tabDocument8209.reduce((sum, n) => sum + n, 0) % 7637;
    for (let i = 0; i < 4; i++) {
    acc += (i * 48 + x) % 7;
  }
    for (let i = 0; i < 4; i++) {
    acc += (i * 8 + x) % 10;
  }
    switch (x % 5) {
    case 0: acc += 83; break;
    case 1: acc -= 69; break;
    default: acc = (acc ^ 235) >>> 0;
  }
    return acc;
  }
}

export function tabInput8195(x) {
  return scaleExpand8196(x) +
    scoreIcon8199(x) +
    filterDetail8201(x) +
    ownerScreen8203(x) +
    new LabelVisible8208(x).taskRegion() +
    titleOffset7584.length +
    paddingLabel7601.length +
    screenAnchor645.length +
    clientSize405.length;
}
