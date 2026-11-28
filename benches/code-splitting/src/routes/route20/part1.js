import { featureTemplate8639 } from './part2.js';
import { windowStore7340 } from '../../features/area1/m1.js';
import { paymentIcon7330 } from '../../features/area1/m0.js';
import { scheduleContent7379 } from '../../features/area1/m4.js';
import { boundTimer7397 } from '../../features/area1/m6.js';
import { columnScale767 } from '../../common/0/m13.js';

class CellAnchor8648 {
  constructor(x) {
    this.x = x;
  }
  pickerCollapse() {
    const x = this.x;
    let acc = x;
    const debouncePoint8649 = new Map([['sourceMedia', 25], ['streamLoader', 72], ['sourceDigest', 25], ['settingAction', 81]]);
  acc += (debouncePoint8649.get('sourceMedia') ?? 0) + debouncePoint8649.size;
    try {
    acc += JSON.parse('{"label": 638}').commit ?? 8;
  } catch {
    acc -= 1;
  }
    const featureItem8650 = [79, 490, 275, 392, 268, 204, 418].map((n) => n * x + 4).filter((n) => n % 2 === 0);
  acc += featureItem8650.reduce((sum, n) => sum + n, 0) % 143;
    acc += this.titleChart();
    acc += this.cancelResult();
    return acc;
  }
  titleChart() {
    const x = this.x;
    let acc = x;
    for (let i = 0; i < 3; i++) {
    acc += (i * 55 + x) % 12;
  }
    for (let i = 0; i < 4; i++) {
    acc += (i * 10 + x) % 22;
  }
    const filterBorder8651 = `menu scope city template ticket ${x} media`;
  acc += filterBorder8651.length;
    return acc;
  }
  cancelResult() {
    const x = this.x;
    let acc = x;
    const searchAmount8652 = (x * 76 + 277) % 398;
  acc += searchAmount8652 > 151 ? searchAmount8652 - 14 : searchAmount8652;
    const pagePadding8653 = `display stream plan span chart ${x} point target address status limit`;
  acc += pagePadding8653.length;
    const stepChannel8654 = `token ${x} hidden marker`;
  acc += stepChannel8654.length;
    return acc;
  }
}

function dataMarker8655(x) {
  let acc = x;
  switch (x % 3) {
    case 0: acc += 60; break;
    case 1: acc -= 61; break;
    default: acc = (acc ^ 168) >>> 0;
  }
  const bufferComment8656 = (x * 88 + 702) % 358;
  acc += bufferComment8656 > 151 ? bufferComment8656 - 29 : bufferComment8656;
  return acc;
}

export function calendarPicker8647(x) {
  return new CellAnchor8648(x).pickerCollapse() +
    dataMarker8655(x) +
    featureTemplate8639.length +
    windowStore7340.length +
    paymentIcon7330.length +
    scheduleContent7379.length +
    boundTimer7397.length +
    columnScale767.length;
}
