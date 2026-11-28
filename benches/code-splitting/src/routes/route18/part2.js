import { paymentChannel8422 } from './part3.js';
import { flagStep7352 } from '../../features/area1/m2.js';
import { windowStore7340 } from '../../features/area1/m1.js';
import { groupCancel7384 } from '../../features/area1/m5.js';

function cancelTheme8439(x) {
  let acc = x;
  if (acc > 3497) {
    acc -= 513;
  } else {
    acc += 'screen source'.length;
  }
  const chartDocument8440 = new Map([['colorMember', 72], ['tagHidden', 95], ['cellTrack', 10], ['trackLayout', 81], ['entryFile', 61]]);
  acc += (chartDocument8440.get('colorMember') ?? 0) + chartDocument8440.size;
  if (acc > 4375) {
    acc -= 807;
  } else {
    acc += 'dashboard table shadow'.length;
  }
  const shareColumn8441 = `branch modal context content ${x} hidden history tab`;
  acc += shareColumn8441.length;
  return acc;
}

function cityTheme8442(x) {
  let acc = x;
  const vendorBatch8443 = `team cursor ${x} layout sort token input`;
  acc += vendorBatch8443.length;
  for (let i = 0; i < 4; i++) {
    acc += (i * 58 + x) % 20;
  }
  const samplePeriod8444 = (x * 71 + 286) % 120;
  acc += samplePeriod8444 > 186 ? samplePeriod8444 - 11 : samplePeriod8444;
  try {
    acc += JSON.parse('{"device": 718}').image ?? 6;
  } catch {
    acc -= 1;
  }
  const cachePreview8445 = `client context asset trend locale ${x} schedule cancel footer cursor quota`;
  acc += cachePreview8445.length;
  const statusBuffer8446 = { title: 'sheet customer file support loader', cluster: 'setting', size: 39, enabled: true };
  acc += statusBuffer8446.title.length + (statusBuffer8446.enabled ? statusBuffer8446.size : 5);
  const clusterData8447 = `support email message owner ${x} bound progress`;
  acc += clusterData8447.length;
  for (let i = 0; i < 3; i++) {
    acc += (i * 40 + x) % 29;
  }
  return acc;
}

function labelPrice8448(x) {
  let acc = x;
  switch (x % 5) {
    case 0: acc += 22; break;
    case 1: acc -= 3; break;
    default: acc = (acc ^ 66) >>> 0;
  }
  const workspaceSchedule8449 = (x * 81 + 993) % 150;
  acc += workspaceSchedule8449 > 49 ? workspaceSchedule8449 - 24 : workspaceSchedule8449;
  try {
    acc += JSON.parse('{"owner": 808}').caption ?? 6;
  } catch {
    acc -= 1;
  }
  const teamMonth8450 = [103, 121, 347, 129].map((n) => n * x + 2).filter((n) => n % 4 === 0);
  acc += teamMonth8450.reduce((sum, n) => sum + n, 0) % 860;
  const numberPlan8451 = (x * 31 + 543) % 443;
  acc += numberPlan8451 > 179 ? numberPlan8451 - 23 : numberPlan8451;
  const dashboardMerge8452 = [247, 166, 360, 432].map((n) => n * x + 3).filter((n) => n % 3 === 0);
  acc += dashboardMerge8452.reduce((sum, n) => sum + n, 0) % 7704;
  const planTimer8453 = { title: 'contact cart route parent', plan: 'project', size: 38, enabled: true };
  acc += planTimer8453.title.length + (planTimer8453.enabled ? planTimer8453.size : 1);
  const modelPixel8454 = `domain ${x} folder period review`;
  acc += modelPixel8454.length;
  switch (x % 4) {
    case 0: acc += 10; break;
    case 1: acc -= 82; break;
    default: acc = (acc ^ 173) >>> 0;
  }
  return acc;
}

function taskScale8455(x) {
  let acc = x;
  const frameOffset8456 = `card share cell buffer ${x} banner draft handle visible`;
  acc += frameOffset8456.length;
  const captionCalendar8457 = [231, 302, 440, 370, 410, 49].map((n) => n * x + 5).filter((n) => n % 5 === 0);
  acc += captionCalendar8457.reduce((sum, n) => sum + n, 0) % 3574;
  if (acc > 1004) {
    acc -= 357;
  } else {
    acc += 'support popup format total'.length;
  }
  const shadowPage8458 = `field upload cell stream ${x} query window`;
  acc += shadowPage8458.length;
  switch (x % 5) {
    case 0: acc += 44; break;
    case 1: acc -= 59; break;
    default: acc = (acc ^ 180) >>> 0;
  }
  if (acc > 608) {
    acc -= 673;
  } else {
    acc += 'shift order'.length;
  }
  return acc;
}

export function storeTimer8438(x) {
  return cancelTheme8439(x) +
    cityTheme8442(x) +
    labelPrice8448(x) +
    taskScale8455(x) +
    paymentChannel8422.length +
    flagStep7352.length +
    windowStore7340.length +
    groupCancel7384.length;
}
