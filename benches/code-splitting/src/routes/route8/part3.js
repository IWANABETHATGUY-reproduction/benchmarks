import { tagPrimary7020 } from './part4.js';
import { rateButton5724 } from '../../features/area0/m23.js';
import { featureHistory5386 } from '../../features/area0/m0.js';

function summaryPoint7035(x) {
  let acc = x;
  const lookupAction7036 = { title: 'payment editor', export: 'customer', size: 34, enabled: true };
  acc += lookupAction7036.title.length + (lookupAction7036.enabled ? lookupAction7036.size : 8);
  const cursorActive7037 = [397, 445, 246, 375].map((n) => n * x + 8).filter((n) => n % 2 === 0);
  acc += cursorActive7037.reduce((sum, n) => sum + n, 0) % 1594;
  const supportRow7038 = new Map([['cacheLimit', 54], ['reportMessage', 84], ['roleParent', 22], ['reviewUser', 30], ['boundStatus', 56]]);
  acc += (supportRow7038.get('cacheLimit') ?? 0) + supportRow7038.size;
  return acc;
}

function buttonShift7039(x) {
  let acc = x;
  for (let i = 0; i < 4; i++) {
    acc += (i * 21 + x) % 8;
  }
  const planTarget7040 = new Map([['timerIndex', 32], ['toggleAddress', 84], ['errorQuota', 1], ['activeSearch', 16]]);
  acc += (planTarget7040.get('timerIndex') ?? 0) + planTarget7040.size;
  switch (x % 4) {
    case 0: acc += 46; break;
    case 1: acc -= 28; break;
    default: acc = (acc ^ 24) >>> 0;
  }
  switch (x % 3) {
    case 0: acc += 54; break;
    case 1: acc -= 7; break;
    default: acc = (acc ^ 193) >>> 0;
  }
  const screenLink7041 = [385, 141, 28, 136].map((n) => n * x + 6).filter((n) => n % 3 === 0);
  acc += screenLink7041.reduce((sum, n) => sum + n, 0) % 9978;
  try {
    acc += JSON.parse('{"billing": 408}').message ?? 5;
  } catch {
    acc -= 1;
  }
  const vendorRoute7042 = `shift email expand update ${x} zone scale calendar`;
  acc += vendorRoute7042.length;
  return acc;
}

class ModalThread7043 {
  constructor(x) {
    this.x = x;
  }
  trackTotal() {
    const x = this.x;
    let acc = x;
    if (acc > 851) {
    acc -= 905;
  } else {
    acc += 'section'.length;
  }
    acc += this.editorButton();
    acc += this.policyPixel();
    return acc;
  }
  editorButton() {
    const x = this.x;
    let acc = x;
    for (let i = 0; i < 4; i++) {
    acc += (i * 74 + x) % 24;
  }
    return acc;
  }
  policyPixel() {
    const x = this.x;
    let acc = x;
    const calendarShare7044 = [329, 121, 370, 208].map((n) => n * x + 7).filter((n) => n % 5 === 0);
  acc += calendarShare7044.reduce((sum, n) => sum + n, 0) % 9777;
    return acc;
  }
}

export function paddingCancel7034(x) {
  return summaryPoint7035(x) +
    buttonShift7039(x) +
    new ModalThread7043(x).trackTotal() +
    tagPrimary7020.length +
    rateButton5724.length +
    featureHistory5386.length;
}
