import { contextHover25885 } from './part1.js';
import { detailCommit24644 } from '../../features/area11/m2.js';
import { taskQuota24627 } from '../../features/area11/m0.js';
import { noticeUpdate24639 } from '../../features/area11/m1.js';
import { buttonUpdate653 } from '../../common/0/m3.js';
import { rowContext254 } from '../../core/m15.js';

function orderBanner25957(x) {
  let acc = x;
  for (let i = 0; i < 2; i++) {
    acc += (i * 57 + x) % 27;
  }
  switch (x % 5) {
    case 0: acc += 68; break;
    case 1: acc -= 65; break;
    default: acc = (acc ^ 207) >>> 0;
  }
  if (acc > 4026) {
    acc -= 427;
  } else {
    acc += 'field comment button'.length;
  }
  const scoreValue25958 = (x * 50 + 298) % 404;
  acc += scoreValue25958 > 63 ? scoreValue25958 - 3 : scoreValue25958;
  switch (x % 5) {
    case 0: acc += 48; break;
    case 1: acc -= 14; break;
    default: acc = (acc ^ 104) >>> 0;
  }
  const categoryTheme25959 = (x * 53 + 401) % 18;
  acc += categoryTheme25959 > 88 ? categoryTheme25959 - 18 : categoryTheme25959;
  try {
    acc += JSON.parse('{"link": 138}').status ?? 9;
  } catch {
    acc -= 1;
  }
  return acc;
}

function summaryVersion25960(x) {
  let acc = x;
  for (let i = 0; i < 4; i++) {
    acc += (i * 7 + x) % 25;
  }
  return acc;
}

export function parentRange25956(x) {
  return orderBanner25957(x) +
    summaryVersion25960(x) +
    contextHover25885.length +
    detailCommit24644.length +
    taskQuota24627.length +
    noticeUpdate24639.length +
    buttonUpdate653.length +
    rowContext254.length;
}
