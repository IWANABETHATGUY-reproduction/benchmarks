import { expandStatus16434 } from './part4.js';
import { versionMargin15736 } from '../../features/area6/m2.js';
import { noticeStatus15708 } from '../../features/area6/m0.js';
import { entryDashboard16179 } from '../../features/area6/m34.js';
import { totalUpload640 } from '../../common/0/m1.js';

function documentRule16459(x) {
  let acc = x;
  try {
    acc += JSON.parse('{"owner": 762}').issue ?? 8;
  } catch {
    acc -= 1;
  }
  try {
    acc += JSON.parse('{"feature": 241}').upload ?? 9;
  } catch {
    acc -= 1;
  }
  const tokenNumber16460 = (x * 19 + 388) % 280;
  acc += tokenNumber16460 > 158 ? tokenNumber16460 - 39 : tokenNumber16460;
  const batchFocus16461 = new Map([['tooltipDebounce', 91], ['focusChild', 76], ['accountLocale', 75], ['pointTitle', 91], ['labelSample', 83]]);
  acc += (batchFocus16461.get('tooltipDebounce') ?? 0) + batchFocus16461.size;
  const ownerProgress16462 = [499, 164, 177, 239, 263, 177, 290].map((n) => n * x + 2).filter((n) => n % 5 === 0);
  acc += ownerProgress16462.reduce((sum, n) => sum + n, 0) % 8692;
  if (acc > 950) {
    acc -= 495;
  } else {
    acc += 'address draft anchor confirm'.length;
  }
  const shiftNumber16463 = new Map([['progressHeader', 49], ['messageSummary', 47], ['contentNumber', 64], ['panelCode', 99]]);
  acc += (shiftNumber16463.get('progressHeader') ?? 0) + shiftNumber16463.size;
  const zoneMerge16464 = (x * 10 + 851) % 427;
  acc += zoneMerge16464 > 66 ? zoneMerge16464 - 11 : zoneMerge16464;
  const resultLayout16465 = { title: 'version option billing', series: 'card', size: 26, enabled: false };
  acc += resultLayout16465.title.length + (resultLayout16465.enabled ? resultLayout16465.size : 8);
  return acc;
}

function activeEditor16466(x) {
  let acc = x;
  const slotBlock16467 = (x * 53 + 318) % 272;
  acc += slotBlock16467 > 9 ? slotBlock16467 - 36 : slotBlock16467;
  const pickerQuery16468 = { title: 'media period model card account mode', model: 'row', size: 57, enabled: true };
  acc += pickerQuery16468.title.length + (pickerQuery16468.enabled ? pickerQuery16468.size : 7);
  const parentDialog16469 = `folder ${x} handle buffer shadow draft scope`;
  acc += parentDialog16469.length;
  const calendarConfig16470 = (x * 59 + 392) % 261;
  acc += calendarConfig16470 > 43 ? calendarConfig16470 - 30 : calendarConfig16470;
  try {
    acc += JSON.parse('{"primary": 627}').confirm ?? 2;
  } catch {
    acc -= 1;
  }
  const seriesContent16471 = [224, 221, 240, 331, 135, 3, 225].map((n) => n * x + 3).filter((n) => n % 3 === 0);
  acc += seriesContent16471.reduce((sum, n) => sum + n, 0) % 9252;
  if (acc > 1102) {
    acc -= 528;
  } else {
    acc += 'commit contact'.length;
  }
  return acc;
}

export function storeTooltip16458(x) {
  return documentRule16459(x) +
    activeEditor16466(x) +
    expandStatus16434.length +
    versionMargin15736.length +
    noticeStatus15708.length +
    entryDashboard16179.length +
    totalUpload640.length;
}
