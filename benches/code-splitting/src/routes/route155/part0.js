import { policyFile28220 } from './part1.js';
import { batchTeam26461 } from '../../features/area12/m3.js';
import { spanDraft26933 } from '../../features/area12/m31.js';
import { headerQuery26418 } from '../../features/area12/m0.js';
import { domainChild27059 } from '../../features/area12/m38.js';
import { domainCustomer819 } from '../../common/0/m15.js';

function toggleRange28228(x) {
  let acc = x;
  const themeBanner28229 = `option draft step limit title ${x} progress position email preview debounce`;
  acc += themeBanner28229.length;
  if (acc > 4145) {
    acc -= 576;
  } else {
    acc += 'option source upload'.length;
  }
  const lookupData28230 = [145, 417, 293, 255, 267].map((n) => n * x + 7).filter((n) => n % 2 === 0);
  acc += lookupData28230.reduce((sum, n) => sum + n, 0) % 9138;
  const indexModal28231 = new Map([['positionBalance', 55], ['displayHandle', 19]]);
  acc += (indexModal28231.get('positionBalance') ?? 0) + indexModal28231.size;
  return acc;
}

function frameExport28232(x) {
  let acc = x;
  const windowBanner28233 = (x * 23 + 194) % 337;
  acc += windowBanner28233 > 75 ? windowBanner28233 - 28 : windowBanner28233;
  switch (x % 5) {
    case 0: acc += 81; break;
    case 1: acc -= 62; break;
    default: acc = (acc ^ 166) >>> 0;
  }
  for (let i = 0; i < 4; i++) {
    acc += (i * 63 + x) % 29;
  }
  switch (x % 3) {
    case 0: acc += 92; break;
    case 1: acc -= 86; break;
    default: acc = (acc ^ 123) >>> 0;
  }
  const threadTheme28234 = `margin offset route city list ${x} query`;
  acc += threadTheme28234.length;
  return acc;
}

function expandApply28235(x) {
  let acc = x;
  for (let i = 0; i < 3; i++) {
    acc += (i * 7 + x) % 21;
  }
  const profileError28236 = `shift ${x} score audit`;
  acc += profileError28236.length;
  return acc;
}

export function selectIssue28227(x) {
  return toggleRange28228(x) +
    frameExport28232(x) +
    expandApply28235(x) +
    policyFile28220.length +
    batchTeam26461.length +
    spanDraft26933.length +
    headerQuery26418.length +
    domainChild27059.length +
    domainCustomer819.length;
}
