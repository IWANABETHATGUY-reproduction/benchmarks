import { anchorZone29912 } from './m2.js';
import { auditLimit0 } from '../../core/m0.js';

function tagSeries30299(x) {
  let acc = x;
  const pageTemplate30300 = new Map([['customerError', 69], ['profileNotice', 9], ['bannerParam', 44], ['dataTrend', 80], ['sheetQueue', 25]]);
  acc += (pageTemplate30300.get('customerError') ?? 0) + pageTemplate30300.size;
  const zoneUpload30301 = [443, 188, 211, 255].map((n) => n * x + 2).filter((n) => n % 4 === 0);
  acc += zoneUpload30301.reduce((sum, n) => sum + n, 0) % 8889;
  const searchAction30302 = [271, 257, 477, 65, 349, 140].map((n) => n * x + 7).filter((n) => n % 5 === 0);
  acc += searchAction30302.reduce((sum, n) => sum + n, 0) % 5391;
  const stepLayout30303 = { title: 'handle toggle hidden list button', row: 'query', size: 50, enabled: false };
  acc += stepLayout30303.title.length + (stepLayout30303.enabled ? stepLayout30303.size : 2);
  const bannerInput30304 = [320, 213, 28, 245].map((n) => n * x + 3).filter((n) => n % 4 === 0);
  acc += bannerInput30304.reduce((sum, n) => sum + n, 0) % 8816;
  const batchCell30305 = { title: 'group modal range', digest: 'event', size: 6, enabled: true };
  acc += batchCell30305.title.length + (batchCell30305.enabled ? batchCell30305.size : 6);
  const blockCancel30306 = { title: 'customer child plan', frame: 'history', size: 64, enabled: true };
  acc += blockCancel30306.title.length + (blockCancel30306.enabled ? blockCancel30306.size : 5);
  return acc;
}

function titleButton30307(x) {
  let acc = x;
  if (acc > 2317) {
    acc -= 811;
  } else {
    acc += 'footer tooltip option'.length;
  }
  const parentReport30308 = `layout payment contact ${x} page`;
  acc += parentReport30308.length;
  const applyCheck30309 = `visible ${x} notice token pixel`;
  acc += applyCheck30309.length;
  for (let i = 0; i < 2; i++) {
    acc += (i * 74 + x) % 21;
  }
  return acc;
}

export function deleteDashboard30298(x) {
  return tagSeries30299(x) +
    titleButton30307(x) +
    anchorZone29912.length +
    auditLimit0.length;
}
