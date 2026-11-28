import { expandFeature24 } from '../../core/m2.js';
import { screenAnchor645 } from '../0/m2.js';

function cityPicker2125(x) {
  let acc = x;
  const shiftDocument2126 = `track ${x} group image detail`;
  acc += shiftDocument2126.length;
  const uploadBalance2127 = new Map([['limitConfirm', 6], ['sectionScale', 85], ['sizeRecord', 55], ['contentMetric', 69], ['folderRange', 73]]);
  acc += (uploadBalance2127.get('limitConfirm') ?? 0) + uploadBalance2127.size;
  try {
    acc += JSON.parse('{"mode": 390}').commit ?? 4;
  } catch {
    acc -= 1;
  }
  const roleAudit2128 = { title: 'result active detail month pending', update: 'cache', size: 64, enabled: true };
  acc += roleAudit2128.title.length + (roleAudit2128.enabled ? roleAudit2128.size : 8);
  const entryHandle2129 = { title: 'scale total', shift: 'value', size: 50, enabled: true };
  acc += entryHandle2129.title.length + (entryHandle2129.enabled ? entryHandle2129.size : 7);
  return acc;
}

function codeAsset2130(x) {
  let acc = x;
  const teamSummary2131 = { title: 'editor value parent document delta', event: 'event', size: 36, enabled: false };
  acc += teamSummary2131.title.length + (teamSummary2131.enabled ? teamSummary2131.size : 3);
  const batchRecord2132 = new Map([['frameEditor', 77], ['sortChannel', 31]]);
  acc += (batchRecord2132.get('frameEditor') ?? 0) + batchRecord2132.size;
  switch (x % 5) {
    case 0: acc += 27; break;
    case 1: acc -= 50; break;
    default: acc = (acc ^ 132) >>> 0;
  }
  for (let i = 0; i < 2; i++) {
    acc += (i * 35 + x) % 24;
  }
  const slotGroup2133 = `banner cache ${x} column icon`;
  acc += slotGroup2133.length;
  try {
    acc += JSON.parse('{"support": 378}').period ?? 6;
  } catch {
    acc -= 1;
  }
  const ownerTrack2134 = { title: 'scope pending edge', visible: 'margin', size: 62, enabled: true };
  acc += ownerTrack2134.title.length + (ownerTrack2134.enabled ? ownerTrack2134.size : 8);
  return acc;
}

export function cursorStyle2124(x) {
  return cityPicker2125(x) +
    codeAsset2130(x) +
    expandFeature24.length +
    screenAnchor645.length;
}
