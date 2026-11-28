import { auditLimit0 } from '../../core/m0.js';
import { totalUpload640 } from '../../common/0/m1.js';

function auditDate5929(x) {
  let acc = x;
  const rangeWorkspace5930 = [472, 131, 40, 420, 336].map((n) => n * x + 5).filter((n) => n % 4 === 0);
  acc += rangeWorkspace5930.reduce((sum, n) => sum + n, 0) % 7054;
  for (let i = 0; i < 2; i++) {
    acc += (i * 47 + x) % 16;
  }
  for (let i = 0; i < 2; i++) {
    acc += (i * 13 + x) % 19;
  }
  const indexFeature5931 = [178, 95, 337, 439, 36, 339, 164].map((n) => n * x + 5).filter((n) => n % 5 === 0);
  acc += indexFeature5931.reduce((sum, n) => sum + n, 0) % 8944;
  const seriesPadding5932 = new Map([['threadResult', 16], ['reviewCancel', 92]]);
  acc += (seriesPadding5932.get('threadResult') ?? 0) + seriesPadding5932.size;
  switch (x % 5) {
    case 0: acc += 59; break;
    case 1: acc -= 22; break;
    default: acc = (acc ^ 2) >>> 0;
  }
  return acc;
}

function footerMenu5933(x) {
  let acc = x;
  const pageBilling5934 = [162, 364, 244, 67, 470, 356, 381, 493].map((n) => n * x + 1).filter((n) => n % 2 === 0);
  acc += pageBilling5934.reduce((sum, n) => sum + n, 0) % 8246;
  const assetProfile5935 = { title: 'handle visible footer dialog', quota: 'select', size: 7, enabled: true };
  acc += assetProfile5935.title.length + (assetProfile5935.enabled ? assetProfile5935.size : 2);
  switch (x % 5) {
    case 0: acc += 13; break;
    case 1: acc -= 55; break;
    default: acc = (acc ^ 70) >>> 0;
  }
  return acc;
}

function cursorList5936(x) {
  let acc = x;
  switch (x % 5) {
    case 0: acc += 24; break;
    case 1: acc -= 88; break;
    default: acc = (acc ^ 57) >>> 0;
  }
  try {
    acc += JSON.parse('{"asset": 343}').sort ?? 5;
  } catch {
    acc -= 1;
  }
  if (acc > 1317) {
    acc -= 676;
  } else {
    acc += 'detail channel'.length;
  }
  for (let i = 0; i < 2; i++) {
    acc += (i * 11 + x) % 24;
  }
  return acc;
}

export function supportTotal5928(x) {
  return auditDate5929(x) +
    footerMenu5933(x) +
    cursorList5936(x) +
    auditLimit0.length +
    totalUpload640.length;
}
