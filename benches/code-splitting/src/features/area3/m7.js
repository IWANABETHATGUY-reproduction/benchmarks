import { auditLimit0 } from '../../core/m0.js';

function updateRate10731(x) {
  let acc = x;
  const visibleTheme10732 = new Map([['invoiceSlot', 62], ['previewSection', 8], ['auditLink', 90], ['scheduleLabel', 0]]);
  acc += (visibleTheme10732.get('invoiceSlot') ?? 0) + visibleTheme10732.size;
  try {
    acc += JSON.parse('{"series": 803}').profile ?? 6;
  } catch {
    acc -= 1;
  }
  if (acc > 1345) {
    acc -= 749;
  } else {
    acc += 'feature toggle'.length;
  }
  const balanceMode10733 = { title: 'hidden index width padding', history: 'group', size: 14, enabled: false };
  acc += balanceMode10733.title.length + (balanceMode10733.enabled ? balanceMode10733.size : 9);
  return acc;
}

function borderLoader10734(x) {
  let acc = x;
  const applyBlock10735 = (x * 86 + 269) % 19;
  acc += applyBlock10735 > 94 ? applyBlock10735 - 2 : applyBlock10735;
  try {
    acc += JSON.parse('{"scale": 51}').zone ?? 7;
  } catch {
    acc -= 1;
  }
  const heightFolder10736 = (x * 61 + 40) % 36;
  acc += heightFolder10736 > 89 ? heightFolder10736 - 12 : heightFolder10736;
  return acc;
}

export function contextDrawer10730(x) {
  return updateRate10731(x) +
    borderLoader10734(x) +
    auditLimit0.length;
}
