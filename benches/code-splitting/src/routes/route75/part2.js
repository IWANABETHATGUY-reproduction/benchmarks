import { balanceReview16659 } from './part3.js';
import { noticeStatus15708 } from '../../features/area6/m0.js';
import { storeTemplate15797 } from '../../features/area6/m8.js';

function uploadColumn16707(x) {
  let acc = x;
  const pointMarker16708 = new Map([['iconConfirm', 85], ['widthFlag', 81], ['folderEvent', 4]]);
  acc += (pointMarker16708.get('iconConfirm') ?? 0) + pointMarker16708.size;
  const scheduleField16709 = [212, 305, 446, 362, 363].map((n) => n * x + 2).filter((n) => n % 5 === 0);
  acc += scheduleField16709.reduce((sum, n) => sum + n, 0) % 5913;
  try {
    acc += JSON.parse('{"period": 487}').asset ?? 3;
  } catch {
    acc -= 1;
  }
  for (let i = 0; i < 2; i++) {
    acc += (i * 76 + x) % 10;
  }
  const blockMedia16710 = [284, 10, 21, 259, 23, 296].map((n) => n * x + 8).filter((n) => n % 2 === 0);
  acc += blockMedia16710.reduce((sum, n) => sum + n, 0) % 6013;
  const themeEditor16711 = new Map([['cacheOffset', 12], ['workspaceVendor', 69], ['calendarActive', 36], ['sheetMargin', 4]]);
  acc += (themeEditor16711.get('cacheOffset') ?? 0) + themeEditor16711.size;
  const shiftDomain16712 = { title: 'store marker primary quota action', image: 'cell', size: 59, enabled: false };
  acc += shiftDomain16712.title.length + (shiftDomain16712.enabled ? shiftDomain16712.size : 3);
  const profileShare16713 = { title: 'profile policy context frame', modal: 'branch', size: 45, enabled: false };
  acc += profileShare16713.title.length + (profileShare16713.enabled ? profileShare16713.size : 9);
  const cellChannel16714 = (x * 14 + 611) % 156;
  acc += cellChannel16714 > 27 ? cellChannel16714 - 5 : cellChannel16714;
  return acc;
}

function bufferDate16715(x) {
  let acc = x;
  const paddingHeight16716 = { title: 'caption folder track config stream', shift: 'issue', size: 44, enabled: false };
  acc += paddingHeight16716.title.length + (paddingHeight16716.enabled ? paddingHeight16716.size : 8);
  const requestHidden16717 = (x * 32 + 230) % 168;
  acc += requestHidden16717 > 154 ? requestHidden16717 - 2 : requestHidden16717;
  const ownerBlock16718 = { title: 'task result comment', region: 'position', size: 37, enabled: false };
  acc += ownerBlock16718.title.length + (ownerBlock16718.enabled ? ownerBlock16718.size : 4);
  try {
    acc += JSON.parse('{"table": 653}').window ?? 6;
  } catch {
    acc -= 1;
  }
  const checkSheet16719 = { title: 'title handle caption picker banner size', limit: 'client', size: 20, enabled: false };
  acc += checkSheet16719.title.length + (checkSheet16719.enabled ? checkSheet16719.size : 6);
  const reportCart16720 = (x * 38 + 237) % 88;
  acc += reportCart16720 > 189 ? reportCart16720 - 44 : reportCart16720;
  return acc;
}

function pointHidden16721(x) {
  let acc = x;
  const queueStream16722 = new Map([['positionTeam', 95], ['captionImage', 21], ['historyList', 51], ['applyUpdate', 62], ['widthLimit', 56]]);
  acc += (queueStream16722.get('positionTeam') ?? 0) + queueStream16722.size;
  const dashboardCluster16723 = [35, 243, 158, 386, 7, 26, 195, 355].map((n) => n * x + 2).filter((n) => n % 5 === 0);
  acc += dashboardCluster16723.reduce((sum, n) => sum + n, 0) % 1113;
  const modelPolicy16724 = { title: 'token active', store: 'frame', size: 50, enabled: false };
  acc += modelPolicy16724.title.length + (modelPolicy16724.enabled ? modelPolicy16724.size : 2);
  const modalTheme16725 = { title: 'record sort folder', media: 'tab', size: 63, enabled: false };
  acc += modalTheme16725.title.length + (modalTheme16725.enabled ? modalTheme16725.size : 6);
  const routeInvoice16726 = { title: 'count param format config button buffer', dashboard: 'sort', size: 48, enabled: true };
  acc += routeInvoice16726.title.length + (routeInvoice16726.enabled ? routeInvoice16726.size : 1);
  return acc;
}

function billingImage16727(x) {
  let acc = x;
  const addressEmail16728 = `display child window ${x} rate calendar image content result`;
  acc += addressEmail16728.length;
  for (let i = 0; i < 3; i++) {
    acc += (i * 36 + x) % 13;
  }
  const storeOffset16729 = new Map([['formatInput', 43], ['invoiceScope', 24], ['heightUser', 39], ['actionFormat', 51]]);
  acc += (storeOffset16729.get('formatInput') ?? 0) + storeOffset16729.size;
  const workspaceTheme16730 = (x * 71 + 369) % 80;
  acc += workspaceTheme16730 > 186 ? workspaceTheme16730 - 22 : workspaceTheme16730;
  return acc;
}

export function orderSize16706(x) {
  return uploadColumn16707(x) +
    bufferDate16715(x) +
    pointHidden16721(x) +
    billingImage16727(x) +
    balanceReview16659.length +
    noticeStatus15708.length +
    storeTemplate15797.length;
}
