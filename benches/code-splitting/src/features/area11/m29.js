import { taskQuota24627 } from './m0.js';
import { noticeUpdate24639 } from './m1.js';
import { issueSheet520 } from '../../core/m33.js';

function dataDate25070(x) {
  let acc = x;
  const targetMerge25071 = { title: 'store range', field: 'setting', size: 47, enabled: false };
  acc += targetMerge25071.title.length + (targetMerge25071.enabled ? targetMerge25071.size : 5);
  if (acc > 4019) {
    acc -= 280;
  } else {
    acc += 'banner'.length;
  }
  switch (x % 5) {
    case 0: acc += 90; break;
    case 1: acc -= 97; break;
    default: acc = (acc ^ 209) >>> 0;
  }
  const versionOffset25072 = [492, 219, 378, 429, 176].map((n) => n * x + 2).filter((n) => n % 5 === 0);
  acc += versionOffset25072.reduce((sum, n) => sum + n, 0) % 3979;
  if (acc > 2849) {
    acc -= 137;
  } else {
    acc += 'metric group'.length;
  }
  if (acc > 1184) {
    acc -= 333;
  } else {
    acc += 'asset'.length;
  }
  return acc;
}

export function folderPayment25069(x) {
  return dataDate25070(x) +
    taskQuota24627.length +
    noticeUpdate24639.length +
    issueSheet520.length;
}
