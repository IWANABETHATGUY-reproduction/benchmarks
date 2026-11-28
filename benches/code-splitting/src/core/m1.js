import { auditLimit0 } from './m0.js';

function panelRow9(x) {
  let acc = x;
  const uploadCache10 = [97, 192, 249, 219, 276, 139, 336, 6].map((n) => n * x + 5).filter((n) => n % 5 === 0);
  acc += uploadCache10.reduce((sum, n) => sum + n, 0) % 3433;
  switch (x % 4) {
    case 0: acc += 98; break;
    case 1: acc -= 8; break;
    default: acc = (acc ^ 27) >>> 0;
  }
  const cellTable11 = { title: 'step handle block feature detail', chart: 'cell', size: 27, enabled: true };
  acc += cellTable11.title.length + (cellTable11.enabled ? cellTable11.size : 1);
  switch (x % 4) {
    case 0: acc += 39; break;
    case 1: acc -= 96; break;
    default: acc = (acc ^ 229) >>> 0;
  }
  const draftEvent12 = new Map([['contactSection', 31], ['activeConfig', 56], ['frameWidth', 16]]);
  acc += (draftEvent12.get('contactSection') ?? 0) + draftEvent12.size;
  const slotAnchor13 = `entry buffer address lookup range ${x} number page table popup table`;
  acc += slotAnchor13.length;
  try {
    acc += JSON.parse('{"period": 263}').panel ?? 9;
  } catch {
    acc -= 1;
  }
  return acc;
}

function codeOption14(x) {
  let acc = x;
  const planSupport15 = { title: 'size query', error: 'dashboard', size: 59, enabled: false };
  acc += planSupport15.title.length + (planSupport15.enabled ? planSupport15.size : 5);
  try {
    acc += JSON.parse('{"image": 821}').layout ?? 4;
  } catch {
    acc -= 1;
  }
  for (let i = 0; i < 3; i++) {
    acc += (i * 53 + x) % 12;
  }
  for (let i = 0; i < 3; i++) {
    acc += (i * 54 + x) % 30;
  }
  try {
    acc += JSON.parse('{"style": 400}').context ?? 1;
  } catch {
    acc -= 1;
  }
  const rangePreview16 = { title: 'device role detail support dashboard list', position: 'store', size: 51, enabled: true };
  acc += rangePreview16.title.length + (rangePreview16.enabled ? rangePreview16.size : 8);
  return acc;
}

function summaryReview17(x) {
  let acc = x;
  for (let i = 0; i < 3; i++) {
    acc += (i * 8 + x) % 12;
  }
  const numberModel18 = `billing template request picker ${x} total view window store asset`;
  acc += numberModel18.length;
  if (acc > 2753) {
    acc -= 143;
  } else {
    acc += 'param stream schedule'.length;
  }
  const orderModal19 = [46, 179, 373].map((n) => n * x + 3).filter((n) => n % 3 === 0);
  acc += orderModal19.reduce((sum, n) => sum + n, 0) % 5886;
  return acc;
}

function boundHandle20(x) {
  let acc = x;
  const expandCart21 = (x * 34 + 370) % 388;
  acc += expandCart21 > 84 ? expandCart21 - 37 : expandCart21;
  switch (x % 5) {
    case 0: acc += 94; break;
    case 1: acc -= 65; break;
    default: acc = (acc ^ 206) >>> 0;
  }
  try {
    acc += JSON.parse('{"sheet": 772}').issue ?? 9;
  } catch {
    acc -= 1;
  }
  const footerFooter22 = [384, 398, 201, 275].map((n) => n * x + 4).filter((n) => n % 3 === 0);
  acc += footerFooter22.reduce((sum, n) => sum + n, 0) % 586;
  const issueSection23 = [464, 256, 40, 387, 99, 249, 230].map((n) => n * x + 6).filter((n) => n % 4 === 0);
  acc += issueSection23.reduce((sum, n) => sum + n, 0) % 6190;
  return acc;
}

export function sizeCell8(x) {
  return panelRow9(x) +
    codeOption14(x) +
    summaryReview17(x) +
    boundHandle20(x) +
    auditLimit0.length;
}
