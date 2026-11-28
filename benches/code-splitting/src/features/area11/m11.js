import { sizeCell8 } from '../../core/m1.js';

function digestTab24825(x) {
  let acc = x;
  for (let i = 0; i < 4; i++) {
    acc += (i * 11 + x) % 20;
  }
  try {
    acc += JSON.parse('{"rule": 65}').tooltip ?? 2;
  } catch {
    acc -= 1;
  }
  switch (x % 4) {
    case 0: acc += 86; break;
    case 1: acc -= 69; break;
    default: acc = (acc ^ 212) >>> 0;
  }
  for (let i = 0; i < 4; i++) {
    acc += (i * 29 + x) % 25;
  }
  const paddingSheet24826 = (x * 79 + 874) % 366;
  acc += paddingSheet24826 > 45 ? paddingSheet24826 - 10 : paddingSheet24826;
  try {
    acc += JSON.parse('{"email": 32}').client ?? 3;
  } catch {
    acc -= 1;
  }
  return acc;
}

class FormatScreen24827 {
  constructor(x) {
    this.x = x;
  }
  anchorScale() {
    const x = this.x;
    let acc = x;
    const styleData24828 = new Map([['reviewPeriod', 3], ['templateConfirm', 73], ['itemTask', 94], ['windowQuery', 32], ['offsetStore', 16]]);
  acc += (styleData24828.get('reviewPeriod') ?? 0) + styleData24828.size;
    const invoiceToggle24829 = [381, 251, 365, 288, 275, 338, 280, 240].map((n) => n * x + 4).filter((n) => n % 4 === 0);
  acc += invoiceToggle24829.reduce((sum, n) => sum + n, 0) % 4113;
    acc += this.previewStore();
    return acc;
  }
  previewStore() {
    const x = this.x;
    let acc = x;
    const collapseTag24830 = new Map([['mergeMenu', 83], ['toggleUpdate', 4], ['hoverZone', 1], ['seriesProject', 31], ['contactCategory', 90]]);
  acc += (collapseTag24830.get('mergeMenu') ?? 0) + collapseTag24830.size;
    switch (x % 5) {
    case 0: acc += 15; break;
    case 1: acc -= 25; break;
    default: acc = (acc ^ 240) >>> 0;
  }
    return acc;
  }
}

export function tokenWindow24824(x) {
  return digestTab24825(x) +
    new FormatScreen24827(x).anchorScale() +
    sizeCell8.length;
}
