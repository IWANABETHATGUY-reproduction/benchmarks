import { blockSheet18175 } from './part3.js';
import { templateRow17466 } from '../../features/area7/m0.js';
import { chartCell18095 } from '../../features/area7/m35.js';
import { footerUpdate17591 } from '../../features/area7/m6.js';
import { fileTheme320 } from '../../core/m19.js';

function spanTitle18186(x) {
  let acc = x;
  switch (x % 5) {
    case 0: acc += 59; break;
    case 1: acc -= 22; break;
    default: acc = (acc ^ 137) >>> 0;
  }
  try {
    acc += JSON.parse('{"hover": 596}').sheet ?? 1;
  } catch {
    acc -= 1;
  }
  const sampleCustomer18187 = [119, 162, 253, 245, 104, 49, 497, 266].map((n) => n * x + 8).filter((n) => n % 2 === 0);
  acc += sampleCustomer18187.reduce((sum, n) => sum + n, 0) % 3942;
  try {
    acc += JSON.parse('{"cancel": 227}').invoice ?? 9;
  } catch {
    acc -= 1;
  }
  switch (x % 5) {
    case 0: acc += 58; break;
    case 1: acc -= 64; break;
    default: acc = (acc ^ 144) >>> 0;
  }
  for (let i = 0; i < 3; i++) {
    acc += (i * 19 + x) % 8;
  }
  const configIcon18188 = [221, 367, 349, 217, 421].map((n) => n * x + 4).filter((n) => n % 5 === 0);
  acc += configIcon18188.reduce((sum, n) => sum + n, 0) % 9287;
  const teamTrend18189 = `data version cluster ${x} trend track route`;
  acc += teamTrend18189.length;
  return acc;
}

function metricPath18190(x) {
  let acc = x;
  const trendTheme18191 = new Map([['trackView', 96], ['borderAudit', 1], ['scopeRow', 4], ['heightSample', 27], ['cancelAnchor', 74]]);
  acc += (trendTheme18191.get('trackView') ?? 0) + trendTheme18191.size;
  const scheduleCollapse18192 = [163, 282, 356, 468, 366, 134, 479, 6].map((n) => n * x + 3).filter((n) => n % 3 === 0);
  acc += scheduleCollapse18192.reduce((sum, n) => sum + n, 0) % 8702;
  for (let i = 0; i < 3; i++) {
    acc += (i * 26 + x) % 20;
  }
  const indexRoute18193 = (x * 73 + 394) % 178;
  acc += indexRoute18193 > 43 ? indexRoute18193 - 37 : indexRoute18193;
  const colorCart18194 = { title: 'flag digest price image record', hidden: 'field', size: 41, enabled: true };
  acc += colorCart18194.title.length + (colorCart18194.enabled ? colorCart18194.size : 6);
  for (let i = 0; i < 2; i++) {
    acc += (i * 23 + x) % 26;
  }
  const sizeVendor18195 = new Map([['sessionEdge', 33], ['valueChannel', 52], ['primaryAmount', 54], ['billingStream', 83]]);
  acc += (sizeVendor18195.get('sessionEdge') ?? 0) + sizeVendor18195.size;
  return acc;
}

function ownerCaption18196(x) {
  let acc = x;
  const noticeAnchor18197 = (x * 95 + 470) % 91;
  acc += noticeAnchor18197 > 52 ? noticeAnchor18197 - 7 : noticeAnchor18197;
  const branchChannel18198 = (x * 52 + 81) % 363;
  acc += branchChannel18198 > 33 ? branchChannel18198 - 46 : branchChannel18198;
  return acc;
}

export function sizeContext18185(x) {
  return spanTitle18186(x) +
    metricPath18190(x) +
    ownerCaption18196(x) +
    blockSheet18175.length +
    templateRow17466.length +
    chartCell18095.length +
    footerUpdate17591.length +
    fileTheme320.length;
}
