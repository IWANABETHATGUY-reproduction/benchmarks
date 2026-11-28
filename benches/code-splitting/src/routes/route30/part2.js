import { paymentCancel10192 } from './part3.js';
import { tagStore8868 } from '../../features/area2/m0.js';
import { balanceError9128 } from '../../features/area2/m9.js';
import { contactAmount9213 } from '../../features/area2/m12.js';
import { themeAccount9234 } from '../../features/area2/m13.js';
import { totalUpload640 } from '../../common/0/m1.js';

function dataSample10204(x) {
  let acc = x;
  const fileEntry10205 = new Map([['toggleScreen', 10], ['scheduleRate', 90], ['batchNotice', 43], ['mergeCategory', 28]]);
  acc += (fileEntry10205.get('toggleScreen') ?? 0) + fileEntry10205.size;
  const tagDelta10206 = `template chart dialog invoice modal ${x} anchor`;
  acc += tagDelta10206.length;
  if (acc > 4031) {
    acc -= 785;
  } else {
    acc += 'menu chart locale anchor'.length;
  }
  if (acc > 878) {
    acc -= 280;
  } else {
    acc += 'apply vendor batch'.length;
  }
  const cardPrimary10207 = { title: 'margin device', card: 'param', size: 7, enabled: true };
  acc += cardPrimary10207.title.length + (cardPrimary10207.enabled ? cardPrimary10207.size : 4);
  return acc;
}

function documentTheme10208(x) {
  let acc = x;
  const buttonMode10209 = (x * 58 + 856) % 475;
  acc += buttonMode10209 > 64 ? buttonMode10209 - 46 : buttonMode10209;
  const spanLink10210 = { title: 'plan dialog metric table domain page', config: 'width', size: 38, enabled: true };
  acc += spanLink10210.title.length + (spanLink10210.enabled ? spanLink10210.size : 3);
  const shadowCity10211 = `editor loader ${x} region setting domain`;
  acc += shadowCity10211.length;
  return acc;
}

function cartStream10212(x) {
  let acc = x;
  if (acc > 499) {
    acc -= 183;
  } else {
    acc += 'param'.length;
  }
  const scaleRate10213 = `drawer ${x} cursor close field step device`;
  acc += scaleRate10213.length;
  const folderStream10214 = new Map([['buttonAnchor', 58], ['sampleBranch', 26]]);
  acc += (folderStream10214.get('buttonAnchor') ?? 0) + folderStream10214.size;
  try {
    acc += JSON.parse('{"select": 539}').button ?? 3;
  } catch {
    acc -= 1;
  }
  if (acc > 2557) {
    acc -= 127;
  } else {
    acc += 'count group param'.length;
  }
  const ticketAmount10215 = `view city rate ${x} group debounce delta display`;
  acc += ticketAmount10215.length;
  switch (x % 4) {
    case 0: acc += 46; break;
    case 1: acc -= 79; break;
    default: acc = (acc ^ 155) >>> 0;
  }
  return acc;
}

function pixelModel10216(x) {
  let acc = x;
  const anchorInvoice10217 = [16, 135, 431, 18, 91].map((n) => n * x + 9).filter((n) => n % 5 === 0);
  acc += anchorInvoice10217.reduce((sum, n) => sum + n, 0) % 1745;
  const badgeDashboard10218 = new Map([['confirmVersion', 8], ['trackProfile', 28], ['edgeQueue', 28], ['routeScope', 41], ['sessionSample', 30]]);
  acc += (badgeDashboard10218.get('confirmVersion') ?? 0) + badgeDashboard10218.size;
  switch (x % 4) {
    case 0: acc += 16; break;
    case 1: acc -= 60; break;
    default: acc = (acc ^ 146) >>> 0;
  }
  try {
    acc += JSON.parse('{"index": 564}').vendor ?? 1;
  } catch {
    acc -= 1;
  }
  return acc;
}

export function pickerNumber10203(x) {
  return dataSample10204(x) +
    documentTheme10208(x) +
    cartStream10212(x) +
    pixelModel10216(x) +
    paymentCancel10192.length +
    tagStore8868.length +
    balanceError9128.length +
    contactAmount9213.length +
    themeAccount9234.length +
    totalUpload640.length;
}
