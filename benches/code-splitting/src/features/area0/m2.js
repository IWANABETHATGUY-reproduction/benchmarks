import { groupBy as loGroupBy, cloneDeep as loCloneDeep } from 'lodash-es';
import { featureHistory5386 } from './m0.js';
import { auditLimit0 } from '../../core/m0.js';
import { totalUpload640 } from '../../common/0/m1.js';

function paymentLabel5405(x) {
  let acc = x;
  const optionSchedule5406 = { title: 'screen trend slot', date: 'stream', size: 60, enabled: true };
  acc += optionSchedule5406.title.length + (optionSchedule5406.enabled ? optionSchedule5406.size : 6);
  if (acc > 1230) {
    acc -= 353;
  } else {
    acc += 'sort'.length;
  }
  const tokenAsset5407 = [354, 483, 397, 271, 427, 97, 33].map((n) => n * x + 5).filter((n) => n % 5 === 0);
  acc += tokenAsset5407.reduce((sum, n) => sum + n, 0) % 4930;
  const hoverZone5408 = (x * 77 + 310) % 436;
  acc += hoverZone5408 > 199 ? hoverZone5408 - 11 : hoverZone5408;
  switch (x % 4) {
    case 0: acc += 4; break;
    case 1: acc -= 77; break;
    default: acc = (acc ^ 151) >>> 0;
  }
  if (acc > 4604) {
    acc -= 853;
  } else {
    acc += 'hidden policy primary'.length;
  }
  return acc;
}

function pageCard5409(x) {
  let acc = x;
  try {
    acc += JSON.parse('{"token": 909}').label ?? 4;
  } catch {
    acc -= 1;
  }
  const bannerPeriod5410 = [30, 423, 162, 88, 294, 193, 227].map((n) => n * x + 4).filter((n) => n % 3 === 0);
  acc += bannerPeriod5410.reduce((sum, n) => sum + n, 0) % 9099;
  for (let i = 0; i < 3; i++) {
    acc += (i * 58 + x) % 16;
  }
  const limitEntry5411 = (x * 21 + 530) % 169;
  acc += limitEntry5411 > 114 ? limitEntry5411 - 41 : limitEntry5411;
  return acc;
}

function focusSummary5412(x) {
  let acc = x;
  const quotaReport5413 = `record client marker stream ${x} month editor`;
  acc += quotaReport5413.length;
  const queueValue5414 = `limit ${x} token`;
  acc += queueValue5414.length;
  for (let i = 0; i < 3; i++) {
    acc += (i * 43 + x) % 21;
  }
  if (acc > 1548) {
    acc -= 763;
  } else {
    acc += 'step upload button quota'.length;
  }
  return acc;
}

export function profileChart5404(x) {
  return paymentLabel5405(x) +
    pageCard5409(x) +
    focusSummary5412(x) +
    loGroupBy.length +
    loCloneDeep.length +
    featureHistory5386.length +
    auditLimit0.length +
    totalUpload640.length;
}
