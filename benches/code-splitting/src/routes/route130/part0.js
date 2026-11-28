import { screenEdge24553 } from './part1.js';
import { viewSeries22849 } from '../../features/area10/m2.js';
import { supportTrack22969 } from '../../features/area10/m9.js';
import { columnScale767 } from '../../common/0/m13.js';

function layoutDevice24567(x) {
  let acc = x;
  const accountFormat24568 = new Map([['quotaStatus', 87], ['selectRoute', 71], ['detailHistory', 23], ['dashboardStream', 72]]);
  acc += (accountFormat24568.get('quotaStatus') ?? 0) + accountFormat24568.size;
  for (let i = 0; i < 4; i++) {
    acc += (i * 22 + x) % 17;
  }
  const pixelSession24569 = (x * 66 + 440) % 169;
  acc += pixelSession24569 > 28 ? pixelSession24569 - 50 : pixelSession24569;
  const popupPayment24570 = new Map([['childHover', 35], ['trackWorkspace', 71], ['errorFocus', 24]]);
  acc += (popupPayment24570.get('childHover') ?? 0) + popupPayment24570.size;
  const billingCell24571 = (x * 33 + 724) % 266;
  acc += billingCell24571 > 81 ? billingCell24571 - 29 : billingCell24571;
  return acc;
}

function headerColor24572(x) {
  let acc = x;
  const childSample24573 = [299, 185, 315, 225, 140, 364, 442].map((n) => n * x + 6).filter((n) => n % 5 === 0);
  acc += childSample24573.reduce((sum, n) => sum + n, 0) % 2240;
  try {
    acc += JSON.parse('{"rate": 598}').review ?? 9;
  } catch {
    acc -= 1;
  }
  const mergePrice24574 = { title: 'link model', param: 'label', size: 57, enabled: true };
  acc += mergePrice24574.title.length + (mergePrice24574.enabled ? mergePrice24574.size : 3);
  try {
    acc += JSON.parse('{"customer": 158}').step ?? 7;
  } catch {
    acc -= 1;
  }
  const pageEvent24575 = (x * 29 + 189) % 340;
  acc += pageEvent24575 > 147 ? pageEvent24575 - 37 : pageEvent24575;
  const focusSelect24576 = [241, 163, 361, 433, 251, 398, 414].map((n) => n * x + 7).filter((n) => n % 3 === 0);
  acc += focusSelect24576.reduce((sum, n) => sum + n, 0) % 2196;
  return acc;
}

export function mergeWidth24566(x) {
  return layoutDevice24567(x) +
    headerColor24572(x) +
    screenEdge24553.length +
    viewSeries22849.length +
    supportTrack22969.length +
    columnScale767.length;
}
