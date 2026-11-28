import { styleEditor27896 } from './part4.js';
import { reviewWidth26444 } from '../../features/area12/m2.js';
import { batchTeam26461 } from '../../features/area12/m3.js';
import { quotaDevice724 } from '../../common/0/m9.js';

function digestField27906(x) {
  let acc = x;
  const paymentOption27907 = `contact record domain ${x} content flag team report popup`;
  acc += paymentOption27907.length;
  const updateThread27908 = (x * 34 + 221) % 328;
  acc += updateThread27908 > 49 ? updateThread27908 - 33 : updateThread27908;
  if (acc > 4471) {
    acc -= 568;
  } else {
    acc += 'offset'.length;
  }
  const tooltipTooltip27909 = new Map([['batchPending', 16], ['uploadProfile', 7]]);
  acc += (tooltipTooltip27909.get('batchPending') ?? 0) + tooltipTooltip27909.size;
  return acc;
}

function bannerMetric27910(x) {
  let acc = x;
  const cancelSchedule27911 = { title: 'email category device context field filter', point: 'thread', size: 55, enabled: true };
  acc += cancelSchedule27911.title.length + (cancelSchedule27911.enabled ? cancelSchedule27911.size : 6);
  const widthItem27912 = new Map([['iconCommit', 91], ['lookupClose', 20], ['folderMenu', 28]]);
  acc += (widthItem27912.get('iconCommit') ?? 0) + widthItem27912.size;
  if (acc > 475) {
    acc -= 147;
  } else {
    acc += 'tab error message score'.length;
  }
  return acc;
}

function itemPath27913(x) {
  let acc = x;
  const policyUser27914 = { title: 'project style billing active', data: 'cursor', size: 61, enabled: true };
  acc += policyUser27914.title.length + (policyUser27914.enabled ? policyUser27914.size : 1);
  switch (x % 3) {
    case 0: acc += 26; break;
    case 1: acc -= 42; break;
    default: acc = (acc ^ 167) >>> 0;
  }
  return acc;
}

export function styleMonth27905(x) {
  return digestField27906(x) +
    bannerMetric27910(x) +
    itemPath27913(x) +
    styleEditor27896.length +
    reviewWidth26444.length +
    batchTeam26461.length +
    quotaDevice724.length;
}
