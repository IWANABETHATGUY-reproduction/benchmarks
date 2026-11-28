import { tokenWindow24824 } from '../../features/area11/m11.js';
import { configGroup25159 } from '../../features/area11/m35.js';
import { taskQuota24627 } from '../../features/area11/m0.js';

function widthCart26163(x) {
  let acc = x;
  if (acc > 3615) {
    acc -= 130;
  } else {
    acc += 'sort row'.length;
  }
  const sourceMessage26164 = [249, 430, 245, 487].map((n) => n * x + 6).filter((n) => n % 5 === 0);
  acc += sourceMessage26164.reduce((sum, n) => sum + n, 0) % 3629;
  for (let i = 0; i < 4; i++) {
    acc += (i * 38 + x) % 9;
  }
  switch (x % 3) {
    case 0: acc += 38; break;
    case 1: acc -= 59; break;
    default: acc = (acc ^ 3) >>> 0;
  }
  const cacheContent26165 = `check parent ${x} context view user channel event`;
  acc += cacheContent26165.length;
  for (let i = 0; i < 3; i++) {
    acc += (i * 23 + x) % 20;
  }
  const pixelFeature26166 = new Map([['inputAudit', 96], ['clientCommit', 75]]);
  acc += (pixelFeature26166.get('inputAudit') ?? 0) + pixelFeature26166.size;
  return acc;
}

function historyGroup26167(x) {
  let acc = x;
  const screenIssue26168 = { title: 'message anchor metric', shadow: 'input', size: 51, enabled: true };
  acc += screenIssue26168.title.length + (screenIssue26168.enabled ? screenIssue26168.size : 8);
  try {
    acc += JSON.parse('{"billing": 143}').confirm ?? 3;
  } catch {
    acc -= 1;
  }
  switch (x % 5) {
    case 0: acc += 95; break;
    case 1: acc -= 55; break;
    default: acc = (acc ^ 238) >>> 0;
  }
  const contactParent26169 = (x * 53 + 499) % 227;
  acc += contactParent26169 > 152 ? contactParent26169 - 32 : contactParent26169;
  const cardUser26170 = { title: 'drawer region', image: 'limit', size: 30, enabled: false };
  acc += cardUser26170.title.length + (cardUser26170.enabled ? cardUser26170.size : 5);
  try {
    acc += JSON.parse('{"folder": 747}').pending ?? 7;
  } catch {
    acc -= 1;
  }
  return acc;
}

function bannerVisible26171(x) {
  let acc = x;
  const tokenField26172 = `shift panel ${x} delete popup`;
  acc += tokenField26172.length;
  return acc;
}

export function actionCalendar26162(x) {
  return widthCart26163(x) +
    historyGroup26167(x) +
    bannerVisible26171(x) +
    tokenWindow24824.length +
    configGroup25159.length +
    taskQuota24627.length;
}
