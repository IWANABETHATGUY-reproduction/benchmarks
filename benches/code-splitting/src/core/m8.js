import { debounce as loDebounce, partition as loPartition, groupBy as loGroupBy } from 'lodash-es';

class ErrorMetric131 {
  constructor(x) {
    this.x = x;
  }
  profileBuffer() {
    const x = this.x;
    let acc = x;
    const threadFeature132 = [85, 151, 170, 154, 24, 492].map((n) => n * x + 8).filter((n) => n % 5 === 0);
  acc += threadFeature132.reduce((sum, n) => sum + n, 0) % 7400;
    switch (x % 3) {
    case 0: acc += 62; break;
    case 1: acc -= 89; break;
    default: acc = (acc ^ 22) >>> 0;
  }
    switch (x % 5) {
    case 0: acc += 87; break;
    case 1: acc -= 9; break;
    default: acc = (acc ^ 166) >>> 0;
  }
    switch (x % 5) {
    case 0: acc += 65; break;
    case 1: acc -= 85; break;
    default: acc = (acc ^ 29) >>> 0;
  }
    const windowRoute133 = `stream user billing sample ${x} model tag user`;
  acc += windowRoute133.length;
    switch (x % 5) {
    case 0: acc += 37; break;
    case 1: acc -= 10; break;
    default: acc = (acc ^ 163) >>> 0;
  }
    try {
    acc += JSON.parse('{"toggle": 677}').locale ?? 7;
  } catch {
    acc -= 1;
  }
    return acc;
  }
}

class ScreenClose134 {
  constructor(x) {
    this.x = x;
  }
  modalEntry() {
    const x = this.x;
    let acc = x;
    try {
    acc += JSON.parse('{"visible": 700}').profile ?? 1;
  } catch {
    acc -= 1;
  }
    const ticketFooter135 = `score region ${x} request city count comment`;
  acc += ticketFooter135.length;
    acc += this.amountCode();
    return acc;
  }
  amountCode() {
    const x = this.x;
    let acc = x;
    const clientPixel136 = (x * 76 + 995) % 144;
  acc += clientPixel136 > 30 ? clientPixel136 - 19 : clientPixel136;
    switch (x % 3) {
    case 0: acc += 41; break;
    case 1: acc -= 13; break;
    default: acc = (acc ^ 241) >>> 0;
  }
    return acc;
  }
}

function requestAmount137(x) {
  let acc = x;
  const viewPopup138 = `timer ${x} flag message`;
  acc += viewPopup138.length;
  return acc;
}

export function tagFlag130(x) {
  return new ErrorMetric131(x).profileBuffer() +
    new ScreenClose134(x).modalEntry() +
    requestAmount137(x) +
    loDebounce.length +
    loPartition.length +
    loGroupBy.length;
}
