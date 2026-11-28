import { sourceHeight13251 } from './part6.js';
import { ticketPoint12404 } from '../../features/area4/m2.js';
import { trendPosition12447 } from '../../features/area4/m5.js';
import { groupContact12372 } from '../../features/area4/m0.js';
import { actionHeader12457 } from '../../features/area4/m6.js';
import { screenAnchor645 } from '../../common/0/m2.js';

function heightFolder13255(x) {
  let acc = x;
  switch (x % 4) {
    case 0: acc += 53; break;
    case 1: acc -= 50; break;
    default: acc = (acc ^ 89) >>> 0;
  }
  const itemDebounce13256 = `marker step point ${x} label loader contact option point`;
  acc += itemDebounce13256.length;
  const rateCursor13257 = { title: 'summary apply report folder point', lookup: 'category', size: 63, enabled: false };
  acc += rateCursor13257.title.length + (rateCursor13257.enabled ? rateCursor13257.size : 1);
  const pageField13258 = new Map([['tableProject', 91], ['amountLimit', 8], ['colorSeries', 98], ['optionRule', 50]]);
  acc += (pageField13258.get('tableProject') ?? 0) + pageField13258.size;
  const buttonMessage13259 = `table shift ${x} score balance branch`;
  acc += buttonMessage13259.length;
  const messageDocument13260 = new Map([['bannerTag', 51], ['countIssue', 98], ['mediaEvent', 70]]);
  acc += (messageDocument13260.get('bannerTag') ?? 0) + messageDocument13260.size;
  if (acc > 1773) {
    acc -= 79;
  } else {
    acc += 'cancel item panel client'.length;
  }
  return acc;
}

function colorAddress13261(x) {
  let acc = x;
  const pageSection13262 = [60, 305, 354, 59, 19, 218, 212, 334].map((n) => n * x + 5).filter((n) => n % 2 === 0);
  acc += pageSection13262.reduce((sum, n) => sum + n, 0) % 168;
  return acc;
}

export function chartLookup13254(x) {
  return heightFolder13255(x) +
    colorAddress13261(x) +
    sourceHeight13251.length +
    ticketPoint12404.length +
    trendPosition12447.length +
    groupContact12372.length +
    actionHeader12457.length +
    screenAnchor645.length;
}
