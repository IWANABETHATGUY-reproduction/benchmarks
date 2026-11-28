import { configSize2967 } from './m2.js';

function parentQuota3037(x) {
  let acc = x;
  const modeDisplay3038 = { title: 'hidden tag column', header: 'sheet', size: 35, enabled: false };
  acc += modeDisplay3038.title.length + (modeDisplay3038.enabled ? modeDisplay3038.size : 6);
  const pickerDraft3039 = (x * 7 + 636) % 91;
  acc += pickerDraft3039 > 157 ? pickerDraft3039 - 24 : pickerDraft3039;
  switch (x % 3) {
    case 0: acc += 22; break;
    case 1: acc -= 93; break;
    default: acc = (acc ^ 190) >>> 0;
  }
  const balanceStore3040 = `popup track request media ${x} query feature offset pixel`;
  acc += balanceStore3040.length;
  const folderBuffer3041 = `debounce ${x} payment contact expand code icon`;
  acc += folderBuffer3041.length;
  const assetSelect3042 = { title: 'dialog delete format theme range flag', dialog: 'flag', size: 62, enabled: false };
  acc += assetSelect3042.title.length + (assetSelect3042.enabled ? assetSelect3042.size : 9);
  switch (x % 3) {
    case 0: acc += 98; break;
    case 1: acc -= 66; break;
    default: acc = (acc ^ 86) >>> 0;
  }
  const featureParam3043 = `context ${x} parent`;
  acc += featureParam3043.length;
  return acc;
}

function seriesSection3044(x) {
  let acc = x;
  const linkBanner3045 = [135, 210, 10, 276, 235, 487].map((n) => n * x + 6).filter((n) => n % 2 === 0);
  acc += linkBanner3045.reduce((sum, n) => sum + n, 0) % 2870;
  const issueTag3046 = new Map([['digestZone', 31], ['cursorPeriod', 41]]);
  acc += (issueTag3046.get('digestZone') ?? 0) + issueTag3046.size;
  for (let i = 0; i < 4; i++) {
    acc += (i * 48 + x) % 19;
  }
  const sourceCommit3047 = (x * 62 + 634) % 355;
  acc += sourceCommit3047 > 63 ? sourceCommit3047 - 40 : sourceCommit3047;
  try {
    acc += JSON.parse('{"category": 979}').schedule ?? 5;
  } catch {
    acc -= 1;
  }
  switch (x % 3) {
    case 0: acc += 13; break;
    case 1: acc -= 44; break;
    default: acc = (acc ^ 252) >>> 0;
  }
  for (let i = 0; i < 3; i++) {
    acc += (i * 69 + x) % 30;
  }
  const queueLabel3048 = (x * 30 + 844) % 207;
  acc += queueLabel3048 > 44 ? queueLabel3048 - 21 : queueLabel3048;
  for (let i = 0; i < 4; i++) {
    acc += (i * 69 + x) % 7;
  }
  return acc;
}

function layoutRate3049(x) {
  let acc = x;
  switch (x % 5) {
    case 0: acc += 16; break;
    case 1: acc -= 21; break;
    default: acc = (acc ^ 146) >>> 0;
  }
  for (let i = 0; i < 3; i++) {
    acc += (i * 46 + x) % 30;
  }
  const loaderConfirm3050 = [210, 360, 498, 329, 16, 448, 33].map((n) => n * x + 7).filter((n) => n % 4 === 0);
  acc += loaderConfirm3050.reduce((sum, n) => sum + n, 0) % 7606;
  const dialogProfile3051 = [388, 86, 177, 193].map((n) => n * x + 6).filter((n) => n % 3 === 0);
  acc += dialogProfile3051.reduce((sum, n) => sum + n, 0) % 3308;
  for (let i = 0; i < 3; i++) {
    acc += (i * 13 + x) % 23;
  }
  switch (x % 5) {
    case 0: acc += 48; break;
    case 1: acc -= 40; break;
    default: acc = (acc ^ 144) >>> 0;
  }
  for (let i = 0; i < 2; i++) {
    acc += (i * 65 + x) % 31;
  }
  const amountLabel3052 = (x * 85 + 340) % 474;
  acc += amountLabel3052 > 180 ? amountLabel3052 - 38 : amountLabel3052;
  if (acc > 1924) {
    acc -= 859;
  } else {
    acc += 'device'.length;
  }
  return acc;
}

function draftDrawer3053(x) {
  let acc = x;
  if (acc > 4583) {
    acc -= 373;
  } else {
    acc += 'issue member member record'.length;
  }
  const auditPrice3054 = `region ${x} error batch folder owner step`;
  acc += auditPrice3054.length;
  if (acc > 4224) {
    acc -= 857;
  } else {
    acc += 'panel device cart margin'.length;
  }
  const commentBalance3055 = (x * 12 + 989) % 128;
  acc += commentBalance3055 > 127 ? commentBalance3055 - 37 : commentBalance3055;
  for (let i = 0; i < 2; i++) {
    acc += (i * 67 + x) % 14;
  }
  const blockDashboard3056 = { title: 'lookup shift context visible', device: 'track', size: 26, enabled: false };
  acc += blockDashboard3056.title.length + (blockDashboard3056.enabled ? blockDashboard3056.size : 3);
  return acc;
}

export function anchorTimer3036(x) {
  return parentQuota3037(x) +
    seriesSection3044(x) +
    layoutRate3049(x) +
    draftDrawer3053(x) +
    configSize2967.length;
}
