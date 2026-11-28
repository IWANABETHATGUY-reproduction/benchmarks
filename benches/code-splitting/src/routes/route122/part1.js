import { billingPrimary23685 } from './part2.js';
import { pendingInvoice23176 } from '../../features/area10/m23.js';
import { searchNotice22856 } from '../../features/area10/m3.js';
import { threadStore22866 } from '../../features/area10/m4.js';
import { cartCategory631 } from '../../common/0/m0.js';

function ticketData23694(x) {
  let acc = x;
  const templateVendor23695 = [40, 72, 265, 226, 80, 349, 496].map((n) => n * x + 9).filter((n) => n % 2 === 0);
  acc += templateVendor23695.reduce((sum, n) => sum + n, 0) % 7904;
  const heightGroup23696 = [95, 318, 371].map((n) => n * x + 2).filter((n) => n % 2 === 0);
  acc += heightGroup23696.reduce((sum, n) => sum + n, 0) % 6099;
  const sizeDetail23697 = (x * 74 + 575) % 327;
  acc += sizeDetail23697 > 125 ? sizeDetail23697 - 50 : sizeDetail23697;
  if (acc > 615) {
    acc -= 105;
  } else {
    acc += 'entry policy'.length;
  }
  const titleTarget23698 = [265, 63, 78, 28].map((n) => n * x + 4).filter((n) => n % 4 === 0);
  acc += titleTarget23698.reduce((sum, n) => sum + n, 0) % 8629;
  try {
    acc += JSON.parse('{"input": 54}').date ?? 7;
  } catch {
    acc -= 1;
  }
  return acc;
}

function positionDevice23699(x) {
  let acc = x;
  if (acc > 3239) {
    acc -= 184;
  } else {
    acc += 'caption device upload'.length;
  }
  try {
    acc += JSON.parse('{"debounce": 569}').track ?? 9;
  } catch {
    acc -= 1;
  }
  const anchorHeight23700 = `table padding store issue cursor ${x} debounce size option`;
  acc += anchorHeight23700.length;
  for (let i = 0; i < 2; i++) {
    acc += (i * 11 + x) % 7;
  }
  try {
    acc += JSON.parse('{"calendar": 375}').marker ?? 4;
  } catch {
    acc -= 1;
  }
  const versionSort23701 = [464, 119, 112, 486, 481, 396, 290, 384].map((n) => n * x + 8).filter((n) => n % 5 === 0);
  acc += versionSort23701.reduce((sum, n) => sum + n, 0) % 4732;
  const quotaResult23702 = (x * 59 + 248) % 315;
  acc += quotaResult23702 > 108 ? quotaResult23702 - 3 : quotaResult23702;
  const shiftPreview23703 = new Map([['rateHandle', 10], ['dialogSession', 12], ['cityHidden', 35], ['contactQuery', 28], ['marginMedia', 17]]);
  acc += (shiftPreview23703.get('rateHandle') ?? 0) + shiftPreview23703.size;
  return acc;
}

export function resultStore23693(x) {
  return ticketData23694(x) +
    positionDevice23699(x) +
    billingPrimary23685.length +
    pendingInvoice23176.length +
    searchNotice22856.length +
    threadStore22866.length +
    cartCategory631.length;
}
