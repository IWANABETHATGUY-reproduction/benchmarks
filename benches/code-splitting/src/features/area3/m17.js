import { auditLimit0 } from '../../core/m0.js';

function balanceItem10847(x) {
  let acc = x;
  switch (x % 3) {
    case 0: acc += 63; break;
    case 1: acc -= 81; break;
    default: acc = (acc ^ 197) >>> 0;
  }
  const timerChild10848 = [449, 17, 342, 96, 362].map((n) => n * x + 7).filter((n) => n % 3 === 0);
  acc += timerChild10848.reduce((sum, n) => sum + n, 0) % 4722;
  const targetAsset10849 = [319, 210, 37, 394].map((n) => n * x + 3).filter((n) => n % 5 === 0);
  acc += targetAsset10849.reduce((sum, n) => sum + n, 0) % 2190;
  for (let i = 0; i < 2; i++) {
    acc += (i * 56 + x) % 31;
  }
  const exportUpload10850 = new Map([['badgeNumber', 89], ['entryScale', 40], ['previewField', 36], ['rateDigest', 8], ['balanceDevice', 97]]);
  acc += (exportUpload10850.get('badgeNumber') ?? 0) + exportUpload10850.size;
  const storeHidden10851 = new Map([['domainDigest', 95], ['cursorBuffer', 70], ['totalExport', 63], ['calendarField', 46]]);
  acc += (storeHidden10851.get('domainDigest') ?? 0) + storeHidden10851.size;
  try {
    acc += JSON.parse('{"hover": 999}').data ?? 1;
  } catch {
    acc -= 1;
  }
  return acc;
}

function sessionFeature10852(x) {
  let acc = x;
  const borderCount10853 = [106, 38, 198, 222, 441].map((n) => n * x + 1).filter((n) => n % 2 === 0);
  acc += borderCount10853.reduce((sum, n) => sum + n, 0) % 9478;
  const tooltipSpan10854 = `account item stream theme issue ${x} progress`;
  acc += tooltipSpan10854.length;
  const indexCancel10855 = { title: 'workspace project tag series', detail: 'cell', size: 54, enabled: false };
  acc += indexCancel10855.title.length + (indexCancel10855.enabled ? indexCancel10855.size : 9);
  return acc;
}

function folderAnchor10856(x) {
  let acc = x;
  const deltaBorder10857 = [96, 218, 221, 484, 285, 310].map((n) => n * x + 2).filter((n) => n % 2 === 0);
  acc += deltaBorder10857.reduce((sum, n) => sum + n, 0) % 1325;
  const borderRecord10858 = `batch table merge value ${x} delete payment locale score`;
  acc += borderRecord10858.length;
  return acc;
}

export function collapseFocus10846(x) {
  return balanceItem10847(x) +
    sessionFeature10852(x) +
    folderAnchor10856(x) +
    auditLimit0.length;
}
