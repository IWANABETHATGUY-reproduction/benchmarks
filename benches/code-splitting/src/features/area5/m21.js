import { partition as loPartition, throttle as loThrottle } from 'lodash-es';
import { calendarOffset14066 } from './m5.js';
import { auditLimit0 } from '../../core/m0.js';

function commitMonth14267(x) {
  let acc = x;
  const scaleWorkspace14268 = { title: 'cache config hover', title: 'flag', size: 44, enabled: true };
  acc += scaleWorkspace14268.title.length + (scaleWorkspace14268.enabled ? scaleWorkspace14268.size : 6);
  switch (x % 3) {
    case 0: acc += 58; break;
    case 1: acc -= 44; break;
    default: acc = (acc ^ 250) >>> 0;
  }
  const dateProfile14269 = `schedule error region batch bound ${x} document customer border`;
  acc += dateProfile14269.length;
  return acc;
}

function dateContact14270(x) {
  let acc = x;
  try {
    acc += JSON.parse('{"team": 96}').branch ?? 7;
  } catch {
    acc -= 1;
  }
  const teamPadding14271 = { title: 'range category trend label sheet', edge: 'source', size: 30, enabled: true };
  acc += teamPadding14271.title.length + (teamPadding14271.enabled ? teamPadding14271.size : 8);
  switch (x % 3) {
    case 0: acc += 49; break;
    case 1: acc -= 56; break;
    default: acc = (acc ^ 92) >>> 0;
  }
  const categoryHistory14272 = [384, 381, 100].map((n) => n * x + 4).filter((n) => n % 2 === 0);
  acc += categoryHistory14272.reduce((sum, n) => sum + n, 0) % 860;
  return acc;
}

function commitValue14273(x) {
  let acc = x;
  const dashboardContact14274 = `billing ${x} row table`;
  acc += dashboardContact14274.length;
  const profileRange14275 = [14, 466, 317, 226, 41, 205].map((n) => n * x + 1).filter((n) => n % 3 === 0);
  acc += profileRange14275.reduce((sum, n) => sum + n, 0) % 5232;
  const seriesAsset14276 = new Map([['supportImage', 4], ['pointRegion', 89], ['popupBorder', 10]]);
  acc += (seriesAsset14276.get('supportImage') ?? 0) + seriesAsset14276.size;
  return acc;
}

export function titleCancel14266(x) {
  return commitMonth14267(x) +
    dateContact14270(x) +
    commitValue14273(x) +
    loPartition.length +
    loThrottle.length +
    calendarOffset14066.length +
    auditLimit0.length;
}
