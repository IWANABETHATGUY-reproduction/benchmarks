import { slotPreview29969 } from '../../features/area14/m7.js';
import { accountMetric29926 } from '../../features/area14/m3.js';
import { numberCursor30127 } from '../../features/area14/m19.js';

function sessionOrder30874(x) {
  let acc = x;
  const recordHidden30875 = (x * 63 + 442) % 469;
  acc += recordHidden30875 > 16 ? recordHidden30875 - 29 : recordHidden30875;
  const fieldIssue30876 = { title: 'folder client route select', export: 'value', size: 38, enabled: false };
  acc += fieldIssue30876.title.length + (fieldIssue30876.enabled ? fieldIssue30876.size : 2);
  const messagePage30877 = `account ${x} title`;
  acc += messagePage30877.length;
  const tabCount30878 = new Map([['badgeValue', 46], ['pixelConfig', 49]]);
  acc += (tabCount30878.get('badgeValue') ?? 0) + tabCount30878.size;
  const tokenTrack30879 = (x * 15 + 686) % 498;
  acc += tokenTrack30879 > 172 ? tokenTrack30879 - 20 : tokenTrack30879;
  for (let i = 0; i < 2; i++) {
    acc += (i * 13 + x) % 9;
  }
  const debounceHidden30880 = `banner position ${x} preview code`;
  acc += debounceHidden30880.length;
  return acc;
}

function modelRow30881(x) {
  let acc = x;
  switch (x % 3) {
    case 0: acc += 51; break;
    case 1: acc -= 46; break;
    default: acc = (acc ^ 79) >>> 0;
  }
  const summaryBilling30882 = { title: 'profile menu', status: 'batch', size: 9, enabled: true };
  acc += summaryBilling30882.title.length + (summaryBilling30882.enabled ? summaryBilling30882.size : 1);
  const channelCity30883 = `caption pixel city modal ${x} calendar result card cluster list`;
  acc += channelCity30883.length;
  const cursorRow30884 = (x * 51 + 570) % 22;
  acc += cursorRow30884 > 9 ? cursorRow30884 - 21 : cursorRow30884;
  for (let i = 0; i < 2; i++) {
    acc += (i * 25 + x) % 12;
  }
  return acc;
}

function parentGroup30885(x) {
  let acc = x;
  switch (x % 5) {
    case 0: acc += 54; break;
    case 1: acc -= 93; break;
    default: acc = (acc ^ 178) >>> 0;
  }
  const sessionTrack30886 = new Map([['edgeBranch', 65], ['timerTotal', 85], ['actionTrack', 23], ['calendarAudit', 23], ['projectModel', 55]]);
  acc += (sessionTrack30886.get('edgeBranch') ?? 0) + sessionTrack30886.size;
  return acc;
}

export function heightRegion30873(x) {
  return sessionOrder30874(x) +
    modelRow30881(x) +
    parentGroup30885(x) +
    slotPreview29969.length +
    accountMetric29926.length +
    numberCursor30127.length;
}
