import { statusPayment6347 } from './part3.js';
import { featureHistory5386 } from '../../features/area0/m0.js';
import { panelStream5764 } from '../../features/area0/m25.js';
import { buttonUpdate653 } from '../../common/0/m3.js';

class LimitClose6355 {
  constructor(x) {
    this.x = x;
  }
  periodEvent() {
    const x = this.x;
    let acc = x;
    const linkParent6356 = `param ${x} group`;
  acc += linkParent6356.length;
    try {
    acc += JSON.parse('{"rule": 380}').media ?? 6;
  } catch {
    acc -= 1;
  }
    for (let i = 0; i < 3; i++) {
    acc += (i * 68 + x) % 10;
  }
    if (acc > 370) {
    acc -= 786;
  } else {
    acc += 'section'.length;
  }
    acc += this.primaryEdge();
    return acc;
  }
  primaryEdge() {
    const x = this.x;
    let acc = x;
    try {
    acc += JSON.parse('{"ticket": 411}').sheet ?? 4;
  } catch {
    acc -= 1;
  }
    if (acc > 2875) {
    acc -= 606;
  } else {
    acc += 'template'.length;
  }
    switch (x % 4) {
    case 0: acc += 76; break;
    case 1: acc -= 51; break;
    default: acc = (acc ^ 226) >>> 0;
  }
    if (acc > 122) {
    acc -= 737;
  } else {
    acc += 'query icon model action'.length;
  }
    return acc;
  }
}

function customerProfile6357(x) {
  let acc = x;
  const inputMonth6358 = new Map([['batchLink', 23], ['teamPadding', 19], ['debounceVendor', 37]]);
  acc += (inputMonth6358.get('batchLink') ?? 0) + inputMonth6358.size;
  const summaryZone6359 = (x * 83 + 983) % 304;
  acc += summaryZone6359 > 163 ? summaryZone6359 - 25 : summaryZone6359;
  const iconCancel6360 = `audit status ${x} device size`;
  acc += iconCancel6360.length;
  if (acc > 2682) {
    acc -= 117;
  } else {
    acc += 'pending'.length;
  }
  const rowDetail6361 = `child timer workspace order badge ${x} value`;
  acc += rowDetail6361.length;
  const zoneDashboard6362 = `score field hover folder ${x} width client item merge`;
  acc += zoneDashboard6362.length;
  switch (x % 5) {
    case 0: acc += 90; break;
    case 1: acc -= 48; break;
    default: acc = (acc ^ 189) >>> 0;
  }
  if (acc > 3395) {
    acc -= 961;
  } else {
    acc += 'schedule popup feature apply'.length;
  }
  switch (x % 5) {
    case 0: acc += 61; break;
    case 1: acc -= 6; break;
    default: acc = (acc ^ 79) >>> 0;
  }
  return acc;
}

class SeriesCheck6363 {
  constructor(x) {
    this.x = x;
  }
  itemFocus() {
    const x = this.x;
    let acc = x;
    for (let i = 0; i < 4; i++) {
    acc += (i * 37 + x) % 26;
  }
    try {
    acc += JSON.parse('{"batch": 26}').color ?? 4;
  } catch {
    acc -= 1;
  }
    const titleDisplay6364 = `table series delta category ${x} calendar share file sort`;
  acc += titleDisplay6364.length;
    for (let i = 0; i < 3; i++) {
    acc += (i * 66 + x) % 12;
  }
    const titleEditor6365 = [127, 15, 6, 283, 454, 167].map((n) => n * x + 3).filter((n) => n % 2 === 0);
  acc += titleEditor6365.reduce((sum, n) => sum + n, 0) % 9269;
    acc += this.accountBilling();
    return acc;
  }
  accountBilling() {
    const x = this.x;
    let acc = x;
    const scopeColumn6366 = `schedule audit month mode ${x} icon order`;
  acc += scopeColumn6366.length;
    switch (x % 3) {
    case 0: acc += 2; break;
    case 1: acc -= 9; break;
    default: acc = (acc ^ 224) >>> 0;
  }
    const previewTable6367 = [395, 481, 452, 124].map((n) => n * x + 5).filter((n) => n % 4 === 0);
  acc += previewTable6367.reduce((sum, n) => sum + n, 0) % 4876;
    const screenDetail6368 = [307, 257, 191].map((n) => n * x + 8).filter((n) => n % 4 === 0);
  acc += screenDetail6368.reduce((sum, n) => sum + n, 0) % 8045;
    if (acc > 3704) {
    acc -= 713;
  } else {
    acc += 'profile setting project owner'.length;
  }
    return acc;
  }
}

function loaderAsset6369(x) {
  let acc = x;
  if (acc > 3401) {
    acc -= 265;
  } else {
    acc += 'limit price detail stream'.length;
  }
  const teamZone6370 = (x * 42 + 247) % 443;
  acc += teamZone6370 > 36 ? teamZone6370 - 27 : teamZone6370;
  const countPixel6371 = new Map([['supportCard', 48], ['teamDevice', 79], ['eventSheet', 80], ['folderBanner', 90], ['dateRule', 34]]);
  acc += (countPixel6371.get('supportCard') ?? 0) + countPixel6371.size;
  switch (x % 5) {
    case 0: acc += 37; break;
    case 1: acc -= 44; break;
    default: acc = (acc ^ 175) >>> 0;
  }
  for (let i = 0; i < 2; i++) {
    acc += (i * 33 + x) % 25;
  }
  switch (x % 5) {
    case 0: acc += 40; break;
    case 1: acc -= 47; break;
    default: acc = (acc ^ 213) >>> 0;
  }
  const loaderTeam6372 = [9, 280, 210, 470, 435, 189].map((n) => n * x + 2).filter((n) => n % 2 === 0);
  acc += loaderTeam6372.reduce((sum, n) => sum + n, 0) % 4155;
  return acc;
}

export function folderPadding6354(x) {
  return new LimitClose6355(x).periodEvent() +
    customerProfile6357(x) +
    new SeriesCheck6363(x).itemFocus() +
    loaderAsset6369(x) +
    statusPayment6347.length +
    featureHistory5386.length +
    panelStream5764.length +
    buttonUpdate653.length;
}
