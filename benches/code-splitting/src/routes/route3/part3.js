import { balanceMessage6338 } from './part4.js';
import { zoneBatch5922 } from '../../features/area0/m37.js';
import { featureHistory5386 } from '../../features/area0/m0.js';
import { labelReport886 } from '../../common/0/m19.js';

class LocaleSession6348 {
  constructor(x) {
    this.x = x;
  }
  childResult() {
    const x = this.x;
    let acc = x;
    switch (x % 5) {
    case 0: acc += 43; break;
    case 1: acc -= 33; break;
    default: acc = (acc ^ 12) >>> 0;
  }
    for (let i = 0; i < 3; i++) {
    acc += (i * 65 + x) % 26;
  }
    acc += this.draftSort();
    acc += this.invoiceHover();
    return acc;
  }
  draftSort() {
    const x = this.x;
    let acc = x;
    switch (x % 4) {
    case 0: acc += 99; break;
    case 1: acc -= 13; break;
    default: acc = (acc ^ 79) >>> 0;
  }
    const rowChild6349 = `label folder padding tag view ${x} batch screen caption source`;
  acc += rowChild6349.length;
    return acc;
  }
  invoiceHover() {
    const x = this.x;
    let acc = x;
    const markerShift6350 = new Map([['captionFilter', 55], ['filterBilling', 83], ['edgeIssue', 45], ['popupData', 91], ['queryInvoice', 66]]);
  acc += (markerShift6350.get('captionFilter') ?? 0) + markerShift6350.size;
    if (acc > 3033) {
    acc -= 88;
  } else {
    acc += 'balance position dashboard'.length;
  }
    return acc;
  }
}

function domainCursor6351(x) {
  let acc = x;
  const modalDialog6352 = `button point ${x} primary title close visible`;
  acc += modalDialog6352.length;
  if (acc > 2217) {
    acc -= 651;
  } else {
    acc += 'flag category'.length;
  }
  if (acc > 554) {
    acc -= 585;
  } else {
    acc += 'color'.length;
  }
  const trendOption6353 = `visible progress view pending border ${x} schedule parent`;
  acc += trendOption6353.length;
  return acc;
}

export function statusPayment6347(x) {
  return new LocaleSession6348(x).childResult() +
    domainCursor6351(x) +
    balanceMessage6338.length +
    zoneBatch5922.length +
    featureHistory5386.length +
    labelReport886.length;
}
