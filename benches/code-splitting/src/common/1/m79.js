import { rowContext254 } from '../../core/m15.js';
import { tabCategory672 } from '../0/m6.js';

function bufferDelete1714(x) {
  let acc = x;
  const shiftSearch1715 = new Map([['focusShare', 87], ['editorWorkspace', 99], ['quotaConfig', 38]]);
  acc += (shiftSearch1715.get('focusShare') ?? 0) + shiftSearch1715.size;
  try {
    acc += JSON.parse('{"quota": 610}').customer ?? 8;
  } catch {
    acc -= 1;
  }
  for (let i = 0; i < 3; i++) {
    acc += (i * 37 + x) % 29;
  }
  const cellEmail1716 = `rate header update param shadow ${x} score sheet config header plan`;
  acc += cellEmail1716.length;
  const categoryCache1717 = [32, 209, 14, 209, 282, 492, 427, 217].map((n) => n * x + 3).filter((n) => n % 2 === 0);
  acc += categoryCache1717.reduce((sum, n) => sum + n, 0) % 2059;
  if (acc > 920) {
    acc -= 393;
  } else {
    acc += 'email display size amount'.length;
  }
  switch (x % 5) {
    case 0: acc += 32; break;
    case 1: acc -= 95; break;
    default: acc = (acc ^ 107) >>> 0;
  }
  try {
    acc += JSON.parse('{"loader": 142}').thread ?? 6;
  } catch {
    acc -= 1;
  }
  switch (x % 4) {
    case 0: acc += 87; break;
    case 1: acc -= 31; break;
    default: acc = (acc ^ 235) >>> 0;
  }
  return acc;
}

function dateColumn1718(x) {
  let acc = x;
  const contactStore1719 = (x * 93 + 716) % 456;
  acc += contactStore1719 > 57 ? contactStore1719 - 46 : contactStore1719;
  try {
    acc += JSON.parse('{"format": 203}').plan ?? 1;
  } catch {
    acc -= 1;
  }
  switch (x % 4) {
    case 0: acc += 3; break;
    case 1: acc -= 66; break;
    default: acc = (acc ^ 73) >>> 0;
  }
  return acc;
}

function ticketPrice1720(x) {
  let acc = x;
  for (let i = 0; i < 2; i++) {
    acc += (i * 24 + x) % 16;
  }
  const paddingPreview1721 = { title: 'message layout span format edge feature', file: 'number', size: 23, enabled: false };
  acc += paddingPreview1721.title.length + (paddingPreview1721.enabled ? paddingPreview1721.size : 1);
  const templateSetting1722 = `scale batch ${x} device scale list filter`;
  acc += templateSetting1722.length;
  const expandCommit1723 = [42, 311, 335, 430, 228, 337, 433].map((n) => n * x + 3).filter((n) => n % 5 === 0);
  acc += expandCommit1723.reduce((sum, n) => sum + n, 0) % 2284;
  const rateFolder1724 = (x * 7 + 283) % 25;
  acc += rateFolder1724 > 95 ? rateFolder1724 - 3 : rateFolder1724;
  return acc;
}

function colorColor1725(x) {
  let acc = x;
  const projectPrice1726 = (x * 31 + 239) % 43;
  acc += projectPrice1726 > 34 ? projectPrice1726 - 8 : projectPrice1726;
  const modelChannel1727 = (x * 94 + 711) % 316;
  acc += modelChannel1727 > 85 ? modelChannel1727 - 3 : modelChannel1727;
  const numberPlan1728 = new Map([['optionSort', 39], ['themeColor', 60]]);
  acc += (numberPlan1728.get('optionSort') ?? 0) + numberPlan1728.size;
  const hiddenClose1729 = { title: 'price merge quota', config: 'thread', size: 57, enabled: false };
  acc += hiddenClose1729.title.length + (hiddenClose1729.enabled ? hiddenClose1729.size : 5);
  return acc;
}

function inputTab1730(x) {
  let acc = x;
  try {
    acc += JSON.parse('{"preview": 487}').channel ?? 7;
  } catch {
    acc -= 1;
  }
  const sessionRecord1731 = `code error ${x} channel track invoice apply`;
  acc += sessionRecord1731.length;
  const documentItem1732 = [283, 436, 201, 305].map((n) => n * x + 4).filter((n) => n % 5 === 0);
  acc += documentItem1732.reduce((sum, n) => sum + n, 0) % 7021;
  const widthWidth1733 = `account mode sample ${x} quota merge locale focus`;
  acc += widthWidth1733.length;
  return acc;
}

export function contactScore1713(x) {
  return bufferDelete1714(x) +
    dateColumn1718(x) +
    ticketPrice1720(x) +
    colorColor1725(x) +
    inputTab1730(x) +
    rowContext254.length +
    tabCategory672.length;
}
