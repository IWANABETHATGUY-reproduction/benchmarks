import { marginPosition8235 } from './part1.js';
import { paymentIcon7330 } from '../../features/area1/m0.js';
import { localeExpand7424 } from '../../features/area1/m7.js';
import { dataRegion858 } from '../../common/0/m18.js';

function frameDashboard8245(x) {
  let acc = x;
  const vendorCount8246 = (x * 83 + 560) % 235;
  acc += vendorCount8246 > 148 ? vendorCount8246 - 22 : vendorCount8246;
  switch (x % 4) {
    case 0: acc += 83; break;
    case 1: acc -= 4; break;
    default: acc = (acc ^ 59) >>> 0;
  }
  const tabFormat8247 = [56, 257, 22, 461, 276, 464, 442].map((n) => n * x + 9).filter((n) => n % 4 === 0);
  acc += tabFormat8247.reduce((sum, n) => sum + n, 0) % 9330;
  switch (x % 4) {
    case 0: acc += 35; break;
    case 1: acc -= 89; break;
    default: acc = (acc ^ 5) >>> 0;
  }
  return acc;
}

class FrameLoader8248 {
  constructor(x) {
    this.x = x;
  }
  anchorCommit() {
    const x = this.x;
    let acc = x;
    const projectUser8249 = new Map([['spanDomain', 7], ['auditOrder', 65], ['layoutEvent', 47], ['titleClose', 26], ['sampleChart', 9]]);
  acc += (projectUser8249.get('spanDomain') ?? 0) + projectUser8249.size;
    const resultInput8250 = new Map([['checkDisplay', 62], ['groupSource', 95], ['slotColor', 77]]);
  acc += (resultInput8250.get('checkDisplay') ?? 0) + resultInput8250.size;
    acc += this.schedulePage();
    acc += this.deleteCode();
    return acc;
  }
  schedulePage() {
    const x = this.x;
    let acc = x;
    if (acc > 3673) {
    acc -= 111;
  } else {
    acc += 'policy'.length;
  }
    const settingStep8251 = `input upload ${x} cart page`;
  acc += settingStep8251.length;
    return acc;
  }
  deleteCode() {
    const x = this.x;
    let acc = x;
    const heightCell8252 = new Map([['layoutMerge', 39], ['visibleUpload', 91], ['eventParent', 14]]);
  acc += (heightCell8252.get('layoutMerge') ?? 0) + heightCell8252.size;
    for (let i = 0; i < 4; i++) {
    acc += (i * 27 + x) % 20;
  }
    return acc;
  }
}

function ownerRole8253(x) {
  let acc = x;
  switch (x % 5) {
    case 0: acc += 97; break;
    case 1: acc -= 74; break;
    default: acc = (acc ^ 203) >>> 0;
  }
  if (acc > 1315) {
    acc -= 186;
  } else {
    acc += 'account shift mode'.length;
  }
  switch (x % 4) {
    case 0: acc += 90; break;
    case 1: acc -= 81; break;
    default: acc = (acc ^ 98) >>> 0;
  }
  const actionEvent8254 = `history value ${x} stream date drawer visible`;
  acc += actionEvent8254.length;
  const footerTheme8255 = [87, 163, 493, 416, 474, 424, 106].map((n) => n * x + 8).filter((n) => n % 2 === 0);
  acc += footerTheme8255.reduce((sum, n) => sum + n, 0) % 613;
  const planIcon8256 = `link select ${x} cursor`;
  acc += planIcon8256.length;
  for (let i = 0; i < 3; i++) {
    acc += (i * 66 + x) % 26;
  }
  const flagProgress8257 = [222, 345, 314, 13, 429, 427].map((n) => n * x + 3).filter((n) => n % 2 === 0);
  acc += flagProgress8257.reduce((sum, n) => sum + n, 0) % 4658;
  const boundPrice8258 = { title: 'table token block branch loader message', session: 'layout', size: 32, enabled: true };
  acc += boundPrice8258.title.length + (boundPrice8258.enabled ? boundPrice8258.size : 1);
  return acc;
}

function detailRecord8259(x) {
  let acc = x;
  for (let i = 0; i < 4; i++) {
    acc += (i * 62 + x) % 30;
  }
  const commentRoute8260 = new Map([['styleRow', 78], ['filePage', 40], ['visibleRate', 72]]);
  acc += (commentRoute8260.get('styleRow') ?? 0) + commentRoute8260.size;
  const reportImage8261 = new Map([['messageShare', 85], ['taskRule', 28], ['editorFooter', 1]]);
  acc += (reportImage8261.get('messageShare') ?? 0) + reportImage8261.size;
  const totalCode8262 = `header cluster summary ${x} model result`;
  acc += totalCode8262.length;
  return acc;
}

export function regionIcon8244(x) {
  return frameDashboard8245(x) +
    new FrameLoader8248(x).anchorCommit() +
    ownerRole8253(x) +
    detailRecord8259(x) +
    marginPosition8235.length +
    paymentIcon7330.length +
    localeExpand7424.length +
    dataRegion858.length;
}
