import { sizeCell8 } from '../../core/m1.js';

function errorResult21682(x) {
  let acc = x;
  const roleTotal21683 = [468, 469, 125, 413].map((n) => n * x + 3).filter((n) => n % 2 === 0);
  acc += roleTotal21683.reduce((sum, n) => sum + n, 0) % 7102;
  const featureResult21684 = `metric email drawer color ${x} field format asset window`;
  acc += featureResult21684.length;
  if (acc > 1440) {
    acc -= 820;
  } else {
    acc += 'branch edge metric'.length;
  }
  switch (x % 4) {
    case 0: acc += 82; break;
    case 1: acc -= 52; break;
    default: acc = (acc ^ 61) >>> 0;
  }
  if (acc > 4313) {
    acc -= 920;
  } else {
    acc += 'order tag step'.length;
  }
  for (let i = 0; i < 2; i++) {
    acc += (i * 29 + x) % 16;
  }
  return acc;
}

function pickerLoader21685(x) {
  let acc = x;
  for (let i = 0; i < 2; i++) {
    acc += (i * 22 + x) % 19;
  }
  const commentPadding21686 = (x * 29 + 759) % 480;
  acc += commentPadding21686 > 57 ? commentPadding21686 - 18 : commentPadding21686;
  const displayPrimary21687 = new Map([['countConfirm', 48], ['emailSummary', 29], ['offsetRange', 36], ['timerScore', 35], ['periodSection', 31]]);
  acc += (displayPrimary21687.get('countConfirm') ?? 0) + displayPrimary21687.size;
  const codeView21688 = [489, 380, 135].map((n) => n * x + 8).filter((n) => n % 3 === 0);
  acc += codeView21688.reduce((sum, n) => sum + n, 0) % 5630;
  const storeRequest21689 = `border block handle button ${x} lookup invoice region`;
  acc += storeRequest21689.length;
  const rowTooltip21690 = [96, 395, 463, 162, 435, 66].map((n) => n * x + 5).filter((n) => n % 4 === 0);
  acc += rowTooltip21690.reduce((sum, n) => sum + n, 0) % 7759;
  if (acc > 4368) {
    acc -= 130;
  } else {
    acc += 'month scope'.length;
  }
  const draftIcon21691 = { title: 'padding image zone path setting', range: 'series', size: 6, enabled: true };
  acc += draftIcon21691.title.length + (draftIcon21691.enabled ? draftIcon21691.size : 9);
  switch (x % 3) {
    case 0: acc += 2; break;
    case 1: acc -= 71; break;
    default: acc = (acc ^ 36) >>> 0;
  }
  return acc;
}

function displayCancel21692(x) {
  let acc = x;
  switch (x % 4) {
    case 0: acc += 38; break;
    case 1: acc -= 90; break;
    default: acc = (acc ^ 136) >>> 0;
  }
  try {
    acc += JSON.parse('{"cart": 904}').parent ?? 5;
  } catch {
    acc -= 1;
  }
  try {
    acc += JSON.parse('{"review": 13}').position ?? 2;
  } catch {
    acc -= 1;
  }
  const headerInvoice21693 = `tooltip amount popup issue ${x} button sort`;
  acc += headerInvoice21693.length;
  return acc;
}

function summaryCard21694(x) {
  let acc = x;
  switch (x % 4) {
    case 0: acc += 69; break;
    case 1: acc -= 86; break;
    default: acc = (acc ^ 77) >>> 0;
  }
  const pendingExpand21695 = new Map([['widthColor', 59], ['cellNumber', 13]]);
  acc += (pendingExpand21695.get('widthColor') ?? 0) + pendingExpand21695.size;
  if (acc > 3036) {
    acc -= 748;
  } else {
    acc += 'zone setting'.length;
  }
  return acc;
}

function paymentAction21696(x) {
  let acc = x;
  const issueChild21697 = [283, 240, 76].map((n) => n * x + 4).filter((n) => n % 5 === 0);
  acc += issueChild21697.reduce((sum, n) => sum + n, 0) % 2019;
  for (let i = 0; i < 3; i++) {
    acc += (i * 77 + x) % 10;
  }
  for (let i = 0; i < 2; i++) {
    acc += (i * 43 + x) % 16;
  }
  const bufferWindow21698 = [463, 107, 189, 337].map((n) => n * x + 5).filter((n) => n % 2 === 0);
  acc += bufferWindow21698.reduce((sum, n) => sum + n, 0) % 804;
  return acc;
}

export function boundSort21681(x) {
  return errorResult21682(x) +
    pickerLoader21685(x) +
    displayCancel21692(x) +
    summaryCard21694(x) +
    paymentAction21696(x) +
    sizeCell8.length;
}
