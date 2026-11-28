import { exportIndex11223 } from './part2.js';
import { rateTrack10698 } from '../../features/area3/m6.js';
import { channelCache10590 } from '../../features/area3/m2.js';
import { confirmBatch10578 } from '../../features/area3/m0.js';
import { cartCategory631 } from '../../common/0/m0.js';

function viewCaption11270(x) {
  let acc = x;
  if (acc > 4664) {
    acc -= 451;
  } else {
    acc += 'request'.length;
  }
  try {
    acc += JSON.parse('{"view": 347}').bound ?? 6;
  } catch {
    acc -= 1;
  }
  switch (x % 5) {
    case 0: acc += 6; break;
    case 1: acc -= 18; break;
    default: acc = (acc ^ 234) >>> 0;
  }
  const exportOwner11271 = (x * 15 + 794) % 121;
  acc += exportOwner11271 > 157 ? exportOwner11271 - 32 : exportOwner11271;
  const tableUpdate11272 = { title: 'source table', row: 'history', size: 1, enabled: false };
  acc += tableUpdate11272.title.length + (tableUpdate11272.enabled ? tableUpdate11272.size : 4);
  try {
    acc += JSON.parse('{"tooltip": 830}').apply ?? 1;
  } catch {
    acc -= 1;
  }
  return acc;
}

function ruleTooltip11273(x) {
  let acc = x;
  const detailPayment11274 = [342, 225, 215, 497, 262, 198, 27].map((n) => n * x + 6).filter((n) => n % 5 === 0);
  acc += detailPayment11274.reduce((sum, n) => sum + n, 0) % 5056;
  const spanMargin11275 = { title: 'source template detail title row', edge: 'block', size: 9, enabled: true };
  acc += spanMargin11275.title.length + (spanMargin11275.enabled ? spanMargin11275.size : 5);
  const flagScale11276 = new Map([['paramValue', 37], ['loaderSource', 46], ['linkReport', 90], ['formatChart', 90]]);
  acc += (flagScale11276.get('paramValue') ?? 0) + flagScale11276.size;
  switch (x % 5) {
    case 0: acc += 15; break;
    case 1: acc -= 13; break;
    default: acc = (acc ^ 73) >>> 0;
  }
  const contentMetric11277 = [458, 316, 292].map((n) => n * x + 9).filter((n) => n % 2 === 0);
  acc += contentMetric11277.reduce((sum, n) => sum + n, 0) % 8901;
  if (acc > 813) {
    acc -= 981;
  } else {
    acc += 'quota title'.length;
  }
  try {
    acc += JSON.parse('{"balance": 277}').data ?? 8;
  } catch {
    acc -= 1;
  }
  const confirmContent11278 = [9, 175, 39, 185, 126, 390, 62, 457].map((n) => n * x + 9).filter((n) => n % 3 === 0);
  acc += confirmContent11278.reduce((sum, n) => sum + n, 0) % 5066;
  return acc;
}

export function columnContext11269(x) {
  return viewCaption11270(x) +
    ruleTooltip11273(x) +
    exportIndex11223.length +
    rateTrack10698.length +
    channelCache10590.length +
    confirmBatch10578.length +
    cartCategory631.length;
}
