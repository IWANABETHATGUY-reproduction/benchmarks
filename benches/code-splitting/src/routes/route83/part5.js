import { versionMargin15736 } from '../../features/area6/m2.js';
import { seriesTimer15807 } from '../../features/area6/m10.js';
import { cacheBound15772 } from '../../features/area6/m5.js';
import { clientThread15922 } from '../../features/area6/m17.js';
import { tabCategory672 } from '../../common/0/m6.js';

function ruleBorder17337(x) {
  let acc = x;
  const issueClose17338 = (x * 80 + 914) % 291;
  acc += issueClose17338 > 141 ? issueClose17338 - 18 : issueClose17338;
  switch (x % 3) {
    case 0: acc += 23; break;
    case 1: acc -= 92; break;
    default: acc = (acc ^ 115) >>> 0;
  }
  switch (x % 3) {
    case 0: acc += 26; break;
    case 1: acc -= 93; break;
    default: acc = (acc ^ 62) >>> 0;
  }
  const digestDialog17339 = `user preview edge ${x} icon data total`;
  acc += digestDialog17339.length;
  if (acc > 4541) {
    acc -= 748;
  } else {
    acc += 'metric document header profile'.length;
  }
  return acc;
}

function cacheModal17340(x) {
  let acc = x;
  const stepTable17341 = new Map([['displayPadding', 66], ['collapseTimer', 39], ['codeConfig', 36]]);
  acc += (stepTable17341.get('displayPadding') ?? 0) + stepTable17341.size;
  const cellDebounce17342 = (x * 38 + 618) % 99;
  acc += cellDebounce17342 > 131 ? cellDebounce17342 - 30 : cellDebounce17342;
  switch (x % 4) {
    case 0: acc += 90; break;
    case 1: acc -= 95; break;
    default: acc = (acc ^ 193) >>> 0;
  }
  for (let i = 0; i < 3; i++) {
    acc += (i * 60 + x) % 12;
  }
  const balanceColor17343 = [394, 72, 59, 139, 201, 247].map((n) => n * x + 2).filter((n) => n % 4 === 0);
  acc += balanceColor17343.reduce((sum, n) => sum + n, 0) % 6272;
  return acc;
}

export function pathTab17336(x) {
  return ruleBorder17337(x) +
    cacheModal17340(x) +
    versionMargin15736.length +
    seriesTimer15807.length +
    cacheBound15772.length +
    clientThread15922.length +
    tabCategory672.length;
}
