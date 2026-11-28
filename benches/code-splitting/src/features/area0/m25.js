import { featureHistory5386 } from './m0.js';
import { metricInput5399 } from './m1.js';
import { confirmSlot53 } from '../../core/m3.js';
import { columnScale767 } from '../../common/0/m13.js';

function sizeQueue5765(x) {
  let acc = x;
  const rangePadding5766 = (x * 77 + 319) % 11;
  acc += rangePadding5766 > 37 ? rangePadding5766 - 45 : rangePadding5766;
  const threadEvent5767 = [471, 346, 147, 75, 66, 5, 203].map((n) => n * x + 7).filter((n) => n % 2 === 0);
  acc += threadEvent5767.reduce((sum, n) => sum + n, 0) % 1541;
  try {
    acc += JSON.parse('{"document": 806}').scope ?? 2;
  } catch {
    acc -= 1;
  }
  const widthBorder5768 = new Map([['scopeDraft', 94], ['editorUpdate', 82]]);
  acc += (widthBorder5768.get('scopeDraft') ?? 0) + widthBorder5768.size;
  for (let i = 0; i < 4; i++) {
    acc += (i * 43 + x) % 23;
  }
  for (let i = 0; i < 3; i++) {
    acc += (i * 36 + x) % 31;
  }
  switch (x % 4) {
    case 0: acc += 65; break;
    case 1: acc -= 86; break;
    default: acc = (acc ^ 185) >>> 0;
  }
  const addressLocale5769 = (x * 37 + 665) % 463;
  acc += addressLocale5769 > 185 ? addressLocale5769 - 18 : addressLocale5769;
  if (acc > 4183) {
    acc -= 96;
  } else {
    acc += 'zone file track hover'.length;
  }
  return acc;
}

function widthView5770(x) {
  let acc = x;
  const assetTheme5771 = `date layout ${x} session sample plan header`;
  acc += assetTheme5771.length;
  switch (x % 5) {
    case 0: acc += 81; break;
    case 1: acc -= 29; break;
    default: acc = (acc ^ 129) >>> 0;
  }
  for (let i = 0; i < 3; i++) {
    acc += (i * 4 + x) % 17;
  }
  for (let i = 0; i < 3; i++) {
    acc += (i * 10 + x) % 9;
  }
  const sessionEvent5772 = [448, 6, 242, 252, 38, 385].map((n) => n * x + 6).filter((n) => n % 3 === 0);
  acc += sessionEvent5772.reduce((sum, n) => sum + n, 0) % 5982;
  const widthSheet5773 = [423, 468, 467].map((n) => n * x + 8).filter((n) => n % 3 === 0);
  acc += widthSheet5773.reduce((sum, n) => sum + n, 0) % 631;
  const uploadCount5774 = (x * 62 + 498) % 423;
  acc += uploadCount5774 > 163 ? uploadCount5774 - 20 : uploadCount5774;
  const ownerLayout5775 = new Map([['addressSetting', 92], ['scoreActive', 31], ['edgeFormat', 41]]);
  acc += (ownerLayout5775.get('addressSetting') ?? 0) + ownerLayout5775.size;
  const taskWidth5776 = new Map([['supportDraft', 44], ['recordMonth', 64]]);
  acc += (taskWidth5776.get('supportDraft') ?? 0) + taskWidth5776.size;
  return acc;
}

function entryColor5777(x) {
  let acc = x;
  const categoryEditor5778 = `cursor ${x} thread close vendor merge`;
  acc += categoryEditor5778.length;
  const roleImage5779 = new Map([['childBatch', 82], ['screenDialog', 96], ['targetSource', 69]]);
  acc += (roleImage5779.get('childBatch') ?? 0) + roleImage5779.size;
  const ruleHover5780 = new Map([['cacheDrawer', 80], ['dialogZone', 46], ['scopeRoute', 6], ['parentActive', 59], ['eventCollapse', 88]]);
  acc += (ruleHover5780.get('cacheDrawer') ?? 0) + ruleHover5780.size;
  const cellMenu5781 = new Map([['summarySeries', 90], ['sourceIcon', 46], ['flagFlag', 9]]);
  acc += (cellMenu5781.get('summarySeries') ?? 0) + cellMenu5781.size;
  switch (x % 5) {
    case 0: acc += 65; break;
    case 1: acc -= 61; break;
    default: acc = (acc ^ 88) >>> 0;
  }
  const cacheShadow5782 = new Map([['screenTheme', 25], ['countMonth', 51]]);
  acc += (cacheShadow5782.get('screenTheme') ?? 0) + cacheShadow5782.size;
  return acc;
}

function footerRoute5783(x) {
  let acc = x;
  const paramResult5784 = [403, 108, 121, 457].map((n) => n * x + 3).filter((n) => n % 3 === 0);
  acc += paramResult5784.reduce((sum, n) => sum + n, 0) % 1846;
  if (acc > 3650) {
    acc -= 449;
  } else {
    acc += 'session drawer'.length;
  }
  const userBorder5785 = new Map([['noticePadding', 34], ['commentDocument', 31], ['stepFeature', 71]]);
  acc += (userBorder5785.get('noticePadding') ?? 0) + userBorder5785.size;
  const selectReport5786 = [259, 15, 438].map((n) => n * x + 4).filter((n) => n % 4 === 0);
  acc += selectReport5786.reduce((sum, n) => sum + n, 0) % 3773;
  const visibleRole5787 = { title: 'domain schedule', source: 'session', size: 34, enabled: true };
  acc += visibleRole5787.title.length + (visibleRole5787.enabled ? visibleRole5787.size : 3);
  return acc;
}

function batchLayout5788(x) {
  let acc = x;
  if (acc > 1164) {
    acc -= 793;
  } else {
    acc += 'option icon group'.length;
  }
  const threadChannel5789 = `badge ${x} preview`;
  acc += threadChannel5789.length;
  for (let i = 0; i < 3; i++) {
    acc += (i * 45 + x) % 15;
  }
  return acc;
}

export function panelStream5764(x) {
  return sizeQueue5765(x) +
    widthView5770(x) +
    entryColor5777(x) +
    footerRoute5783(x) +
    batchLayout5788(x) +
    featureHistory5386.length +
    metricInput5399.length +
    confirmSlot53.length +
    columnScale767.length;
}
