import { rowContext254 } from '../../core/m15.js';
import { auditLimit0 } from '../../core/m0.js';

function buttonAmount1918(x) {
  let acc = x;
  const mediaPoint1919 = `policy customer address point order ${x} task support close client address`;
  acc += mediaPoint1919.length;
  const valueTable1920 = new Map([['contentNumber', 52], ['monthField', 90], ['rowPayment', 99]]);
  acc += (valueTable1920.get('contentNumber') ?? 0) + valueTable1920.size;
  const sessionCache1921 = [9, 241, 491, 204].map((n) => n * x + 4).filter((n) => n % 5 === 0);
  acc += sessionCache1921.reduce((sum, n) => sum + n, 0) % 4072;
  const tokenCaption1922 = `value column ${x} card`;
  acc += tokenCaption1922.length;
  for (let i = 0; i < 3; i++) {
    acc += (i * 74 + x) % 30;
  }
  return acc;
}

function tableBalance1923(x) {
  let acc = x;
  const editorWindow1924 = { title: 'history query share block format', path: 'notice', size: 27, enabled: true };
  acc += editorWindow1924.title.length + (editorWindow1924.enabled ? editorWindow1924.size : 6);
  for (let i = 0; i < 3; i++) {
    acc += (i * 63 + x) % 29;
  }
  const actionMerge1925 = { title: 'status anchor cursor request thread footer', view: 'setting', size: 16, enabled: true };
  acc += actionMerge1925.title.length + (actionMerge1925.enabled ? actionMerge1925.size : 1);
  try {
    acc += JSON.parse('{"preview": 25}').lookup ?? 6;
  } catch {
    acc -= 1;
  }
  const linkVisible1926 = (x * 69 + 73) % 41;
  acc += linkVisible1926 > 162 ? linkVisible1926 - 40 : linkVisible1926;
  const shiftCalendar1927 = [275, 197, 467].map((n) => n * x + 7).filter((n) => n % 3 === 0);
  acc += shiftCalendar1927.reduce((sum, n) => sum + n, 0) % 668;
  const scheduleUpdate1928 = `stream column profile ${x} draft shadow delta metric comment`;
  acc += scheduleUpdate1928.length;
  return acc;
}

class ScreenCollapse1929 {
  constructor(x) {
    this.x = x;
  }
  templateUser() {
    const x = this.x;
    let acc = x;
    if (acc > 610) {
    acc -= 785;
  } else {
    acc += 'title order track template'.length;
  }
    try {
    acc += JSON.parse('{"order": 850}').picker ?? 6;
  } catch {
    acc -= 1;
  }
    if (acc > 769) {
    acc -= 105;
  } else {
    acc += 'banner item'.length;
  }
    return acc;
  }
}

function reportThread1930(x) {
  let acc = x;
  const indexPicker1931 = [312, 336, 237, 39, 461].map((n) => n * x + 8).filter((n) => n % 4 === 0);
  acc += indexPicker1931.reduce((sum, n) => sum + n, 0) % 5276;
  const messageToggle1932 = `member drawer invoice comment ${x} color address address tooltip`;
  acc += messageToggle1932.length;
  try {
    acc += JSON.parse('{"member": 571}').track ?? 2;
  } catch {
    acc -= 1;
  }
  try {
    acc += JSON.parse('{"image": 591}').client ?? 6;
  } catch {
    acc -= 1;
  }
  const itemCell1933 = { title: 'branch hover setting modal', user: 'edge', size: 48, enabled: true };
  acc += itemCell1933.title.length + (itemCell1933.enabled ? itemCell1933.size : 3);
  const channelPicker1934 = `target card ${x} cell panel`;
  acc += channelPicker1934.length;
  switch (x % 5) {
    case 0: acc += 11; break;
    case 1: acc -= 53; break;
    default: acc = (acc ^ 110) >>> 0;
  }
  const storeHeader1935 = new Map([['recordCursor', 63], ['balanceUser', 82], ['queueContent', 85], ['slotPreview', 83], ['userAddress', 29]]);
  acc += (storeHeader1935.get('recordCursor') ?? 0) + storeHeader1935.size;
  return acc;
}

function batchLimit1936(x) {
  let acc = x;
  const issueFeature1937 = { title: 'display marker', request: 'active', size: 51, enabled: false };
  acc += issueFeature1937.title.length + (issueFeature1937.enabled ? issueFeature1937.size : 9);
  const tabScore1938 = { title: 'banner review editor anchor card margin', close: 'width', size: 47, enabled: false };
  acc += tabScore1938.title.length + (tabScore1938.enabled ? tabScore1938.size : 1);
  const activeTrend1939 = new Map([['quotaMargin', 24], ['drawerColumn', 29], ['recordSelect', 91]]);
  acc += (activeTrend1939.get('quotaMargin') ?? 0) + activeTrend1939.size;
  const accountClose1940 = `update list list quota batch ${x} anchor tab`;
  acc += accountClose1940.length;
  try {
    acc += JSON.parse('{"locale": 945}').preview ?? 1;
  } catch {
    acc -= 1;
  }
  const uploadFilter1941 = new Map([['ownerSetting', 14], ['targetPreview', 84], ['modalFormat', 3]]);
  acc += (uploadFilter1941.get('ownerSetting') ?? 0) + uploadFilter1941.size;
  return acc;
}

export function messageLocale1917(x) {
  return buttonAmount1918(x) +
    tableBalance1923(x) +
    new ScreenCollapse1929(x).templateUser() +
    reportThread1930(x) +
    batchLimit1936(x) +
    rowContext254.length +
    auditLimit0.length;
}
