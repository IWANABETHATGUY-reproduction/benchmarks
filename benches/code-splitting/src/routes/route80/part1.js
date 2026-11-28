import { selectPadding17035 } from './part2.js';
import { heightCustomer15990 } from '../../features/area6/m21.js';
import { noticeStatus15708 } from '../../features/area6/m0.js';
import { displayPanel15742 } from '../../features/area6/m3.js';
import { pageEmail15718 } from '../../features/area6/m1.js';
import { issueBanner2021 } from '../../common/2/m100.js';

function queueWindow17045(x) {
  let acc = x;
  const userPadding17046 = { title: 'cart theme bound workspace model footer', project: 'page', size: 19, enabled: true };
  acc += userPadding17046.title.length + (userPadding17046.enabled ? userPadding17046.size : 6);
  const queryDisplay17047 = (x * 64 + 563) % 158;
  acc += queryDisplay17047 > 111 ? queryDisplay17047 - 38 : queryDisplay17047;
  const progressVersion17048 = [295, 479, 53, 276, 17, 27].map((n) => n * x + 8).filter((n) => n % 5 === 0);
  acc += progressVersion17048.reduce((sum, n) => sum + n, 0) % 1607;
  switch (x % 5) {
    case 0: acc += 53; break;
    case 1: acc -= 57; break;
    default: acc = (acc ^ 90) >>> 0;
  }
  return acc;
}

function hoverPoint17049(x) {
  let acc = x;
  if (acc > 579) {
    acc -= 901;
  } else {
    acc += 'panel queue'.length;
  }
  const deviceThread17050 = { title: 'link setting position tooltip month', order: 'vendor', size: 17, enabled: false };
  acc += deviceThread17050.title.length + (deviceThread17050.enabled ? deviceThread17050.size : 6);
  if (acc > 138) {
    acc -= 202;
  } else {
    acc += 'series'.length;
  }
  switch (x % 5) {
    case 0: acc += 72; break;
    case 1: acc -= 77; break;
    default: acc = (acc ^ 158) >>> 0;
  }
  const zoneRange17051 = { title: 'email expand view', dialog: 'total', size: 20, enabled: true };
  acc += zoneRange17051.title.length + (zoneRange17051.enabled ? zoneRange17051.size : 3);
  try {
    acc += JSON.parse('{"series": 792}').route ?? 9;
  } catch {
    acc -= 1;
  }
  const sheetError17052 = new Map([['styleNumber', 27], ['periodAudit', 34]]);
  acc += (sheetError17052.get('styleNumber') ?? 0) + sheetError17052.size;
  const widthBatch17053 = (x * 51 + 574) % 81;
  acc += widthBatch17053 > 134 ? widthBatch17053 - 20 : widthBatch17053;
  const loaderDomain17054 = [328, 429, 118, 404, 389, 221, 81, 305].map((n) => n * x + 5).filter((n) => n % 3 === 0);
  acc += loaderDomain17054.reduce((sum, n) => sum + n, 0) % 3918;
  return acc;
}

function resultStore17055(x) {
  let acc = x;
  try {
    acc += JSON.parse('{"icon": 537}').task ?? 4;
  } catch {
    acc -= 1;
  }
  try {
    acc += JSON.parse('{"confirm": 278}').padding ?? 5;
  } catch {
    acc -= 1;
  }
  const documentProfile17056 = [225, 430, 454, 28, 250].map((n) => n * x + 4).filter((n) => n % 3 === 0);
  acc += documentProfile17056.reduce((sum, n) => sum + n, 0) % 7839;
  try {
    acc += JSON.parse('{"count": 870}').action ?? 2;
  } catch {
    acc -= 1;
  }
  if (acc > 878) {
    acc -= 821;
  } else {
    acc += 'status'.length;
  }
  const stepPrimary17057 = { title: 'notice request ticket badge detail', balance: 'review', size: 32, enabled: false };
  acc += stepPrimary17057.title.length + (stepPrimary17057.enabled ? stepPrimary17057.size : 7);
  const sectionBorder17058 = (x * 92 + 314) % 487;
  acc += sectionBorder17058 > 25 ? sectionBorder17058 - 5 : sectionBorder17058;
  const resultChannel17059 = new Map([['addressCart', 10], ['categoryEditor', 18], ['statusRate', 66], ['batchIcon', 22]]);
  acc += (resultChannel17059.get('addressCart') ?? 0) + resultChannel17059.size;
  const totalDraft17060 = `feature image icon ${x} marker`;
  acc += totalDraft17060.length;
  return acc;
}

function formatAmount17061(x) {
  let acc = x;
  switch (x % 4) {
    case 0: acc += 88; break;
    case 1: acc -= 19; break;
    default: acc = (acc ^ 156) >>> 0;
  }
  const slotGroup17062 = `setting ${x} number display request`;
  acc += slotGroup17062.length;
  return acc;
}

export function auditApply17044(x) {
  return queueWindow17045(x) +
    hoverPoint17049(x) +
    resultStore17055(x) +
    formatAmount17061(x) +
    selectPadding17035.length +
    heightCustomer15990.length +
    noticeStatus15708.length +
    displayPanel15742.length +
    pageEmail15718.length +
    issueBanner2021.length;
}
