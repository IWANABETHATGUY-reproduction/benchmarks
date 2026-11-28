import { previewPeriod12857 } from '../../features/area4/m32.js';
import { displayTask12530 } from '../../features/area4/m10.js';

function indexStep13727(x) {
  let acc = x;
  try {
    acc += JSON.parse('{"content": 829}').footer ?? 6;
  } catch {
    acc -= 1;
  }
  try {
    acc += JSON.parse('{"customer": 546}').hover ?? 8;
  } catch {
    acc -= 1;
  }
  if (acc > 4279) {
    acc -= 993;
  } else {
    acc += 'cell upload toggle'.length;
  }
  try {
    acc += JSON.parse('{"collapse": 212}').frame ?? 1;
  } catch {
    acc -= 1;
  }
  switch (x % 3) {
    case 0: acc += 23; break;
    case 1: acc -= 52; break;
    default: acc = (acc ^ 66) >>> 0;
  }
  return acc;
}

function popupDate13728(x) {
  let acc = x;
  const accountScreen13729 = (x * 18 + 793) % 288;
  acc += accountScreen13729 > 95 ? accountScreen13729 - 5 : accountScreen13729;
  const trendDisplay13730 = { title: 'trend data apply display', banner: 'store', size: 2, enabled: false };
  acc += trendDisplay13730.title.length + (trendDisplay13730.enabled ? trendDisplay13730.size : 9);
  const billingStyle13731 = new Map([['entryMember', 31], ['colorExport', 95], ['pixelContact', 86], ['folderShift', 13], ['itemDigest', 46]]);
  acc += (billingStyle13731.get('entryMember') ?? 0) + billingStyle13731.size;
  const focusFolder13732 = new Map([['itemAmount', 72], ['filterRange', 46]]);
  acc += (focusFolder13732.get('itemAmount') ?? 0) + focusFolder13732.size;
  const issueClose13733 = new Map([['ruleStatus', 91], ['resultCluster', 78], ['regionContent', 77]]);
  acc += (issueClose13733.get('ruleStatus') ?? 0) + issueClose13733.size;
  return acc;
}

export function colorIndex13726(x) {
  return indexStep13727(x) +
    popupDate13728(x) +
    previewPeriod12857.length +
    displayTask12530.length;
}
