import { toggleStep14000 } from '../../features/area5/m0.js';
import { sizeTeam14006 } from '../../features/area5/m1.js';
import { columnDomain14210 } from '../../features/area5/m15.js';
import { rateCluster14014 } from '../../features/area5/m2.js';

function queryFooter14929(x) {
  let acc = x;
  const configLoader14930 = [442, 85, 468, 186].map((n) => n * x + 6).filter((n) => n % 2 === 0);
  acc += configLoader14930.reduce((sum, n) => sum + n, 0) % 9328;
  try {
    acc += JSON.parse('{"media": 466}').asset ?? 9;
  } catch {
    acc -= 1;
  }
  const teamPoint14931 = [271, 86, 488].map((n) => n * x + 6).filter((n) => n % 3 === 0);
  acc += teamPoint14931.reduce((sum, n) => sum + n, 0) % 9055;
  const noticeQuota14932 = new Map([['titleFooter', 64], ['ownerTarget', 10], ['documentInput', 78]]);
  acc += (noticeQuota14932.get('titleFooter') ?? 0) + noticeQuota14932.size;
  try {
    acc += JSON.parse('{"metric": 723}').review ?? 5;
  } catch {
    acc -= 1;
  }
  for (let i = 0; i < 3; i++) {
    acc += (i * 18 + x) % 20;
  }
  return acc;
}

function noticeIssue14933(x) {
  let acc = x;
  const sessionColor14934 = `merge cache ${x} window search date`;
  acc += sessionColor14934.length;
  const inputEmail14935 = (x * 19 + 741) % 450;
  acc += inputEmail14935 > 85 ? inputEmail14935 - 14 : inputEmail14935;
  if (acc > 2408) {
    acc -= 540;
  } else {
    acc += 'upload project owner input'.length;
  }
  const layoutRoute14936 = [134, 127, 120, 309, 344, 99, 213, 260].map((n) => n * x + 9).filter((n) => n % 2 === 0);
  acc += layoutRoute14936.reduce((sum, n) => sum + n, 0) % 5000;
  const quotaProject14937 = new Map([['heightHeader', 19], ['columnFilter', 72]]);
  acc += (quotaProject14937.get('heightHeader') ?? 0) + quotaProject14937.size;
  return acc;
}

function optionConfig14938(x) {
  let acc = x;
  const contactBalance14939 = { title: 'table channel policy editor', folder: 'review', size: 2, enabled: true };
  acc += contactBalance14939.title.length + (contactBalance14939.enabled ? contactBalance14939.size : 5);
  for (let i = 0; i < 3; i++) {
    acc += (i * 12 + x) % 29;
  }
  if (acc > 4828) {
    acc -= 70;
  } else {
    acc += 'template'.length;
  }
  for (let i = 0; i < 4; i++) {
    acc += (i * 19 + x) % 25;
  }
  switch (x % 5) {
    case 0: acc += 88; break;
    case 1: acc -= 45; break;
    default: acc = (acc ^ 76) >>> 0;
  }
  const queuePending14940 = (x * 80 + 675) % 66;
  acc += queuePending14940 > 135 ? queuePending14940 - 13 : queuePending14940;
  return acc;
}

function contentTitle14941(x) {
  let acc = x;
  try {
    acc += JSON.parse('{"span": 990}').channel ?? 6;
  } catch {
    acc -= 1;
  }
  const buttonPayment14942 = { title: 'value scale number shadow policy', edge: 'title', size: 40, enabled: false };
  acc += buttonPayment14942.title.length + (buttonPayment14942.enabled ? buttonPayment14942.size : 2);
  for (let i = 0; i < 4; i++) {
    acc += (i * 25 + x) % 27;
  }
  const searchWindow14943 = (x * 73 + 900) % 45;
  acc += searchWindow14943 > 148 ? searchWindow14943 - 7 : searchWindow14943;
  const linkOrder14944 = (x * 7 + 327) % 350;
  acc += linkOrder14944 > 37 ? linkOrder14944 - 31 : linkOrder14944;
  return acc;
}

function widthAudit14945(x) {
  let acc = x;
  const userConfig14946 = new Map([['digestFormat', 56], ['profileChannel', 22], ['itemFilter', 15], ['stepLocale', 25], ['hoverOwner', 6]]);
  acc += (userConfig14946.get('digestFormat') ?? 0) + userConfig14946.size;
  for (let i = 0; i < 2; i++) {
    acc += (i * 14 + x) % 17;
  }
  const frameExpand14947 = `version calendar margin ${x} message`;
  acc += frameExpand14947.length;
  return acc;
}

export function codeMember14928(x) {
  return queryFooter14929(x) +
    noticeIssue14933(x) +
    optionConfig14938(x) +
    contentTitle14941(x) +
    widthAudit14945(x) +
    toggleStep14000.length +
    sizeTeam14006.length +
    columnDomain14210.length +
    rateCluster14014.length;
}
