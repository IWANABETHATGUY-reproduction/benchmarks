import { auditLimit0 } from '../../core/m0.js';
import { cursorToken87 } from '../../core/m5.js';

function cartZone1780(x) {
  let acc = x;
  const historyMessage1781 = [410, 28, 333, 243, 263, 296].map((n) => n * x + 5).filter((n) => n % 3 === 0);
  acc += historyMessage1781.reduce((sum, n) => sum + n, 0) % 2020;
  const teamTooltip1782 = `account month slot source ${x} confirm total`;
  acc += teamTooltip1782.length;
  switch (x % 3) {
    case 0: acc += 27; break;
    case 1: acc -= 14; break;
    default: acc = (acc ^ 83) >>> 0;
  }
  switch (x % 3) {
    case 0: acc += 87; break;
    case 1: acc -= 36; break;
    default: acc = (acc ^ 247) >>> 0;
  }
  const cellImage1783 = (x * 31 + 624) % 278;
  acc += cellImage1783 > 175 ? cellImage1783 - 50 : cellImage1783;
  return acc;
}

function stepUser1784(x) {
  let acc = x;
  const itemInvoice1785 = `image ${x} button entry column`;
  acc += itemInvoice1785.length;
  const userTrend1786 = (x * 40 + 436) % 192;
  acc += userTrend1786 > 175 ? userTrend1786 - 29 : userTrend1786;
  const cacheTemplate1787 = [495, 402, 368, 251, 420].map((n) => n * x + 7).filter((n) => n % 4 === 0);
  acc += cacheTemplate1787.reduce((sum, n) => sum + n, 0) % 1930;
  const displayFrame1788 = { title: 'index shift data billing', view: 'cluster', size: 48, enabled: false };
  acc += displayFrame1788.title.length + (displayFrame1788.enabled ? displayFrame1788.size : 5);
  const imageScore1789 = (x * 95 + 361) % 106;
  acc += imageScore1789 > 24 ? imageScore1789 - 20 : imageScore1789;
  const borderPayment1790 = new Map([['debounceFolder', 42], ['activeParent', 86]]);
  acc += (borderPayment1790.get('debounceFolder') ?? 0) + borderPayment1790.size;
  try {
    acc += JSON.parse('{"position": 153}').display ?? 7;
  } catch {
    acc -= 1;
  }
  const pendingChild1791 = (x * 8 + 151) % 17;
  acc += pendingChild1791 > 8 ? pendingChild1791 - 32 : pendingChild1791;
  const tableEntry1792 = [82, 322, 156, 165, 78].map((n) => n * x + 9).filter((n) => n % 3 === 0);
  acc += tableEntry1792.reduce((sum, n) => sum + n, 0) % 5535;
  return acc;
}

function hoverTag1793(x) {
  let acc = x;
  const modeOrder1794 = (x * 32 + 59) % 185;
  acc += modeOrder1794 > 43 ? modeOrder1794 - 38 : modeOrder1794;
  const imagePopup1795 = [238, 73, 231].map((n) => n * x + 1).filter((n) => n % 2 === 0);
  acc += imagePopup1795.reduce((sum, n) => sum + n, 0) % 3330;
  const pageTooltip1796 = new Map([['uploadLoader', 21], ['memberMarker', 38], ['badgeOwner', 23], ['sampleSupport', 15], ['reviewVendor', 11]]);
  acc += (pageTooltip1796.get('uploadLoader') ?? 0) + pageTooltip1796.size;
  return acc;
}

function visibleToken1797(x) {
  let acc = x;
  const captionFlag1798 = [45, 303, 161].map((n) => n * x + 9).filter((n) => n % 5 === 0);
  acc += captionFlag1798.reduce((sum, n) => sum + n, 0) % 8636;
  const invoiceTemplate1799 = [287, 209, 332].map((n) => n * x + 8).filter((n) => n % 2 === 0);
  acc += invoiceTemplate1799.reduce((sum, n) => sum + n, 0) % 7810;
  for (let i = 0; i < 4; i++) {
    acc += (i * 40 + x) % 8;
  }
  const primaryCaption1800 = `bound ${x} billing email device`;
  acc += primaryCaption1800.length;
  const paramFocus1801 = [176, 135, 289].map((n) => n * x + 1).filter((n) => n % 2 === 0);
  acc += paramFocus1801.reduce((sum, n) => sum + n, 0) % 1234;
  try {
    acc += JSON.parse('{"document": 889}').scale ?? 7;
  } catch {
    acc -= 1;
  }
  const flagTotal1802 = new Map([['pathScope', 18], ['pathWorkspace', 60], ['planDate', 26], ['anchorProgress', 91], ['branchTemplate', 60]]);
  acc += (flagTotal1802.get('pathScope') ?? 0) + flagTotal1802.size;
  return acc;
}

function drawerWindow1803(x) {
  let acc = x;
  const visibleTrack1804 = (x * 59 + 614) % 357;
  acc += visibleTrack1804 > 121 ? visibleTrack1804 - 50 : visibleTrack1804;
  const fileDate1805 = `sample ${x} dialog shadow summary`;
  acc += fileDate1805.length;
  try {
    acc += JSON.parse('{"target": 582}').link ?? 9;
  } catch {
    acc -= 1;
  }
  const localeMode1806 = `queue pending error ${x} comment`;
  acc += localeMode1806.length;
  for (let i = 0; i < 3; i++) {
    acc += (i * 14 + x) % 13;
  }
  return acc;
}

export function deleteField1779(x) {
  return cartZone1780(x) +
    stepUser1784(x) +
    hoverTag1793(x) +
    visibleToken1797(x) +
    drawerWindow1803(x) +
    auditLimit0.length +
    cursorToken87.length;
}
