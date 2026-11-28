import { detailMode6463 } from './part3.js';
import { featureHistory5386 } from '../../features/area0/m0.js';
import { collapseBalance5887 } from '../../features/area0/m33.js';
import { pixelTarget5471 } from '../../features/area0/m9.js';
import { mergeSeries5433 } from '../../features/area0/m6.js';
import { screenAnchor645 } from '../../common/0/m2.js';
import { auditLimit0 } from '../../core/m0.js';

function clientMerge6477(x) {
  let acc = x;
  const modeSort6478 = new Map([['versionTrack', 18], ['tooltipCity', 41]]);
  acc += (modeSort6478.get('versionTrack') ?? 0) + modeSort6478.size;
  for (let i = 0; i < 3; i++) {
    acc += (i * 34 + x) % 7;
  }
  const scaleDialog6479 = `path check buffer ${x} column`;
  acc += scaleDialog6479.length;
  try {
    acc += JSON.parse('{"check": 576}').shift ?? 3;
  } catch {
    acc -= 1;
  }
  for (let i = 0; i < 3; i++) {
    acc += (i * 59 + x) % 29;
  }
  return acc;
}

export function modelGroup6476(x) {
  return clientMerge6477(x) +
    detailMode6463.length +
    featureHistory5386.length +
    collapseBalance5887.length +
    pixelTarget5471.length +
    mergeSeries5433.length +
    screenAnchor645.length +
    auditLimit0.length;
}
