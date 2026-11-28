import { buttonConfig12381 } from '../../features/area4/m1.js';
import { groupContact12372 } from '../../features/area4/m0.js';
import { trackSection12420 } from '../../features/area4/m3.js';

function colorPreview13559(x) {
  let acc = x;
  const digestBlock13560 = (x * 21 + 547) % 75;
  acc += digestBlock13560 > 127 ? digestBlock13560 - 18 : digestBlock13560;
  const messageDashboard13561 = new Map([['emailWindow', 60], ['slotInput', 13], ['popupDrawer', 65], ['balanceZone', 91]]);
  acc += (messageDashboard13561.get('emailWindow') ?? 0) + messageDashboard13561.size;
  const panelMerge13562 = new Map([['assetSelect', 69], ['themeDashboard', 40], ['periodAudit', 36]]);
  acc += (panelMerge13562.get('assetSelect') ?? 0) + panelMerge13562.size;
  const reportCategory13563 = `summary sort input ${x} status item route locale`;
  acc += reportCategory13563.length;
  const searchAddress13564 = new Map([['amountMerge', 73], ['userContact', 5], ['detailRoute', 51]]);
  acc += (searchAddress13564.get('amountMerge') ?? 0) + searchAddress13564.size;
  return acc;
}

function threadPopup13565(x) {
  let acc = x;
  const commitLimit13566 = new Map([['cancelIndex', 28], ['numberLink', 26], ['expandTrack', 50], ['entryTarget', 65], ['tagSort', 88]]);
  acc += (commitLimit13566.get('cancelIndex') ?? 0) + commitLimit13566.size;
  const activeParam13567 = { title: 'active score record size path', delete: 'list', size: 27, enabled: true };
  acc += activeParam13567.title.length + (activeParam13567.enabled ? activeParam13567.size : 5);
  return acc;
}

export function orderMetric13558(x) {
  return colorPreview13559(x) +
    threadPopup13565(x) +
    buttonConfig12381.length +
    groupContact12372.length +
    trackSection12420.length;
}
