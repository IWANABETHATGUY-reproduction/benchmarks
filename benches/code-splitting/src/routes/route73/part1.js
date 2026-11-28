import { seriesTicket16350 } from './part2.js';
import { noticeStatus15708 } from '../../features/area6/m0.js';
import { versionMargin15736 } from '../../features/area6/m2.js';
import { dataRegion858 } from '../../common/0/m18.js';
import { optionEdge69 } from '../../core/m4.js';

function detailPixel16381(x) {
  let acc = x;
  switch (x % 4) {
    case 0: acc += 41; break;
    case 1: acc -= 82; break;
    default: acc = (acc ^ 205) >>> 0;
  }
  try {
    acc += JSON.parse('{"primary": 210}').cancel ?? 8;
  } catch {
    acc -= 1;
  }
  for (let i = 0; i < 2; i++) {
    acc += (i * 49 + x) % 9;
  }
  try {
    acc += JSON.parse('{"drawer": 619}').tag ?? 7;
  } catch {
    acc -= 1;
  }
  return acc;
}

function styleLabel16382(x) {
  let acc = x;
  const boundDashboard16383 = `shadow quota client profile ${x} series lookup template check contact`;
  acc += boundDashboard16383.length;
  if (acc > 2722) {
    acc -= 505;
  } else {
    acc += 'status thread payment'.length;
  }
  const paddingUser16384 = `sort quota ${x} screen`;
  acc += paddingUser16384.length;
  for (let i = 0; i < 2; i++) {
    acc += (i * 40 + x) % 31;
  }
  const iconAnchor16385 = (x * 54 + 104) % 183;
  acc += iconAnchor16385 > 133 ? iconAnchor16385 - 12 : iconAnchor16385;
  const teamConfig16386 = { title: 'height audit member', share: 'screen', size: 39, enabled: true };
  acc += teamConfig16386.title.length + (teamConfig16386.enabled ? teamConfig16386.size : 3);
  const scoreTrend16387 = (x * 7 + 268) % 275;
  acc += scoreTrend16387 > 150 ? scoreTrend16387 - 25 : scoreTrend16387;
  return acc;
}

function memberTrack16388(x) {
  let acc = x;
  try {
    acc += JSON.parse('{"sample": 720}').branch ?? 2;
  } catch {
    acc -= 1;
  }
  const heightHover16389 = { title: 'context step', model: 'label', size: 58, enabled: false };
  acc += heightHover16389.title.length + (heightHover16389.enabled ? heightHover16389.size : 5);
  const confirmOption16390 = new Map([['confirmWorkspace', 49], ['displayScore', 73], ['confirmClose', 19], ['linkTeam', 61], ['previewReport', 47]]);
  acc += (confirmOption16390.get('confirmWorkspace') ?? 0) + confirmOption16390.size;
  for (let i = 0; i < 3; i++) {
    acc += (i * 53 + x) % 23;
  }
  return acc;
}

export function fieldMetric16380(x) {
  return detailPixel16381(x) +
    styleLabel16382(x) +
    memberTrack16388(x) +
    seriesTicket16350.length +
    noticeStatus15708.length +
    versionMargin15736.length +
    dataRegion858.length +
    optionEdge69.length;
}
