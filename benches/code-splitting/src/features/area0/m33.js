import { debounce as loDebounce } from 'lodash-es';
import { contentHidden167 } from '../../core/m11.js';

function rowProject5888(x) {
  let acc = x;
  const styleRule5889 = { title: 'vendor store message row', drawer: 'section', size: 28, enabled: false };
  acc += styleRule5889.title.length + (styleRule5889.enabled ? styleRule5889.size : 8);
  if (acc > 3572) {
    acc -= 305;
  } else {
    acc += 'email amount'.length;
  }
  const footerExpand5890 = (x * 75 + 529) % 471;
  acc += footerExpand5890 > 191 ? footerExpand5890 - 11 : footerExpand5890;
  const styleClose5891 = [342, 93, 472, 102, 180].map((n) => n * x + 2).filter((n) => n % 5 === 0);
  acc += styleClose5891.reduce((sum, n) => sum + n, 0) % 7045;
  return acc;
}

function taskBlock5892(x) {
  let acc = x;
  const optionDelete5893 = (x * 73 + 730) % 442;
  acc += optionDelete5893 > 159 ? optionDelete5893 - 11 : optionDelete5893;
  if (acc > 613) {
    acc -= 211;
  } else {
    acc += 'audit'.length;
  }
  switch (x % 4) {
    case 0: acc += 5; break;
    case 1: acc -= 48; break;
    default: acc = (acc ^ 201) >>> 0;
  }
  const markerCity5894 = new Map([['stepIndex', 58], ['pageCell', 46], ['periodConfirm', 6], ['periodCode', 47], ['codeFilter', 83]]);
  acc += (markerCity5894.get('stepIndex') ?? 0) + markerCity5894.size;
  if (acc > 2006) {
    acc -= 687;
  } else {
    acc += 'payment delta data'.length;
  }
  if (acc > 4591) {
    acc -= 751;
  } else {
    acc += 'banner tab city'.length;
  }
  return acc;
}

class EntryList5895 {
  constructor(x) {
    this.x = x;
  }
  streamPayment() {
    const x = this.x;
    let acc = x;
    const cityTicket5896 = (x * 35 + 747) % 338;
  acc += cityTicket5896 > 162 ? cityTicket5896 - 41 : cityTicket5896;
    if (acc > 2558) {
    acc -= 248;
  } else {
    acc += 'marker hidden invoice'.length;
  }
    acc += this.pointCursor();
    acc += this.timerPrice();
    return acc;
  }
  pointCursor() {
    const x = this.x;
    let acc = x;
    const filterScale5897 = new Map([['detailColumn', 35], ['sampleLoader', 72], ['batchCart', 42]]);
  acc += (filterScale5897.get('detailColumn') ?? 0) + filterScale5897.size;
    const balanceConfirm5898 = new Map([['customerTimer', 57], ['ruleLocale', 73]]);
  acc += (balanceConfirm5898.get('customerTimer') ?? 0) + balanceConfirm5898.size;
    return acc;
  }
  timerPrice() {
    const x = this.x;
    let acc = x;
    try {
    acc += JSON.parse('{"route": 381}').account ?? 1;
  } catch {
    acc -= 1;
  }
    switch (x % 3) {
    case 0: acc += 52; break;
    case 1: acc -= 54; break;
    default: acc = (acc ^ 200) >>> 0;
  }
    return acc;
  }
}

export function collapseBalance5887(x) {
  return rowProject5888(x) +
    taskBlock5892(x) +
    new EntryList5895(x).streamPayment() +
    loDebounce.length +
    contentHidden167.length;
}
