import { borderSchedule26119 } from './part2.js';
import { settingSearch24966 } from '../../features/area11/m21.js';
import { taskQuota24627 } from '../../features/area11/m0.js';
import { noticeUpdate24639 } from '../../features/area11/m1.js';
import { labelReport886 } from '../../common/0/m19.js';

function filterModal26145(x) {
  let acc = x;
  switch (x % 3) {
    case 0: acc += 11; break;
    case 1: acc -= 46; break;
    default: acc = (acc ^ 240) >>> 0;
  }
  if (acc > 3215) {
    acc -= 322;
  } else {
    acc += 'city chart margin column'.length;
  }
  const resultDelete26146 = `margin tooltip border window token ${x} confirm address input region parent`;
  acc += resultDelete26146.length;
  const templateTable26147 = new Map([['modalNotice', 53], ['draftReport', 46], ['trackActive', 27], ['windowMetric', 7]]);
  acc += (templateTable26147.get('modalNotice') ?? 0) + templateTable26147.size;
  const modalContext26148 = new Map([['tagOption', 30], ['documentPending', 23], ['threadContact', 21], ['cardSchedule', 58], ['shareBilling', 85]]);
  acc += (modalContext26148.get('tagOption') ?? 0) + modalContext26148.size;
  const searchColumn26149 = `channel policy step report screen ${x} tag child block timer link`;
  acc += searchColumn26149.length;
  if (acc > 3956) {
    acc -= 774;
  } else {
    acc += 'parent'.length;
  }
  return acc;
}

function pageTitle26150(x) {
  let acc = x;
  try {
    acc += JSON.parse('{"session": 324}').action ?? 1;
  } catch {
    acc -= 1;
  }
  for (let i = 0; i < 4; i++) {
    acc += (i * 50 + x) % 11;
  }
  const zonePayment26151 = [71, 465, 121, 69, 159, 491].map((n) => n * x + 6).filter((n) => n % 2 === 0);
  acc += zonePayment26151.reduce((sum, n) => sum + n, 0) % 1407;
  const vendorSession26152 = [289, 220, 221, 130, 363].map((n) => n * x + 8).filter((n) => n % 4 === 0);
  acc += vendorSession26152.reduce((sum, n) => sum + n, 0) % 4106;
  switch (x % 4) {
    case 0: acc += 89; break;
    case 1: acc -= 28; break;
    default: acc = (acc ^ 80) >>> 0;
  }
  for (let i = 0; i < 2; i++) {
    acc += (i * 18 + x) % 18;
  }
  return acc;
}

function summaryThread26153(x) {
  let acc = x;
  const trackTicket26154 = `city ${x} debounce support track`;
  acc += trackTicket26154.length;
  for (let i = 0; i < 2; i++) {
    acc += (i * 58 + x) % 31;
  }
  try {
    acc += JSON.parse('{"height": 339}').edge ?? 4;
  } catch {
    acc -= 1;
  }
  const seriesSection26155 = [298, 430, 144, 403, 230].map((n) => n * x + 4).filter((n) => n % 3 === 0);
  acc += seriesSection26155.reduce((sum, n) => sum + n, 0) % 1619;
  for (let i = 0; i < 4; i++) {
    acc += (i * 57 + x) % 9;
  }
  switch (x % 3) {
    case 0: acc += 20; break;
    case 1: acc -= 39; break;
    default: acc = (acc ^ 148) >>> 0;
  }
  const workspaceContent26156 = new Map([['displayPanel', 90], ['ownerSection', 35]]);
  acc += (workspaceContent26156.get('displayPanel') ?? 0) + workspaceContent26156.size;
  return acc;
}

export function imageSource26144(x) {
  return filterModal26145(x) +
    pageTitle26150(x) +
    summaryThread26153(x) +
    borderSchedule26119.length +
    settingSearch24966.length +
    taskQuota24627.length +
    noticeUpdate24639.length +
    labelReport886.length;
}
