import { auditLimit0 } from '../../core/m0.js';
import { sizeCell8 } from '../../core/m1.js';
import { cartCategory631 } from '../0/m0.js';

function teamFile1522(x) {
  let acc = x;
  switch (x % 4) {
    case 0: acc += 27; break;
    case 1: acc -= 4; break;
    default: acc = (acc ^ 28) >>> 0;
  }
  const dialogDate1523 = `editor ${x} account rate`;
  acc += dialogDate1523.length;
  const sessionContent1524 = new Map([['widthView', 38], ['deleteTheme', 93]]);
  acc += (sessionContent1524.get('widthView') ?? 0) + sessionContent1524.size;
  for (let i = 0; i < 3; i++) {
    acc += (i * 14 + x) % 28;
  }
  const pageMenu1525 = [27, 316, 463].map((n) => n * x + 3).filter((n) => n % 5 === 0);
  acc += pageMenu1525.reduce((sum, n) => sum + n, 0) % 5699;
  const themeOffset1526 = new Map([['historyOption', 54], ['policyTarget', 46], ['checkLink', 8], ['entrySeries', 34]]);
  acc += (themeOffset1526.get('historyOption') ?? 0) + themeOffset1526.size;
  const popupButton1527 = (x * 34 + 401) % 412;
  acc += popupButton1527 > 187 ? popupButton1527 - 49 : popupButton1527;
  return acc;
}

export function eventAudit1521(x) {
  return teamFile1522(x) +
    auditLimit0.length +
    sizeCell8.length +
    cartCategory631.length;
}
