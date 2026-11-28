import { deltaQueue5425 } from '../../features/area0/m5.js';
import { metricInput5399 } from '../../features/area0/m1.js';
import { profileChart5404 } from '../../features/area0/m2.js';
import { screenAnchor645 } from '../../common/0/m2.js';

function pathFlag6321(x) {
  let acc = x;
  switch (x % 4) {
    case 0: acc += 5; break;
    case 1: acc -= 35; break;
    default: acc = (acc ^ 170) >>> 0;
  }
  const borderCount6322 = [302, 153, 374, 313, 445, 164, 377, 271].map((n) => n * x + 2).filter((n) => n % 4 === 0);
  acc += borderCount6322.reduce((sum, n) => sum + n, 0) % 901;
  for (let i = 0; i < 2; i++) {
    acc += (i * 56 + x) % 28;
  }
  for (let i = 0; i < 2; i++) {
    acc += (i * 36 + x) % 14;
  }
  try {
    acc += JSON.parse('{"channel": 653}').badge ?? 3;
  } catch {
    acc -= 1;
  }
  if (acc > 3538) {
    acc -= 686;
  } else {
    acc += 'editor report'.length;
  }
  const deleteOption6323 = `thread cell score ${x} item`;
  acc += deleteOption6323.length;
  if (acc > 1647) {
    acc -= 938;
  } else {
    acc += 'drawer handle handle'.length;
  }
  switch (x % 4) {
    case 0: acc += 23; break;
    case 1: acc -= 20; break;
    default: acc = (acc ^ 54) >>> 0;
  }
  return acc;
}

class PeriodTarget6324 {
  constructor(x) {
    this.x = x;
  }
  batchFeature() {
    const x = this.x;
    let acc = x;
    switch (x % 3) {
    case 0: acc += 92; break;
    case 1: acc -= 61; break;
    default: acc = (acc ^ 205) >>> 0;
  }
    const dashboardPlan6325 = (x * 29 + 972) % 327;
  acc += dashboardPlan6325 > 55 ? dashboardPlan6325 - 36 : dashboardPlan6325;
    const sectionDrawer6326 = new Map([['primaryWorkspace', 16], ['childBalance', 83], ['clusterInput', 43]]);
  acc += (sectionDrawer6326.get('primaryWorkspace') ?? 0) + sectionDrawer6326.size;
    const headerWindow6327 = (x * 22 + 724) % 376;
  acc += headerWindow6327 > 24 ? headerWindow6327 - 47 : headerWindow6327;
    if (acc > 1432) {
    acc -= 601;
  } else {
    acc += 'workspace cancel export'.length;
  }
    return acc;
  }
}

function marginFile6328(x) {
  let acc = x;
  for (let i = 0; i < 2; i++) {
    acc += (i * 34 + x) % 25;
  }
  if (acc > 3889) {
    acc -= 632;
  } else {
    acc += 'confirm height'.length;
  }
  if (acc > 3601) {
    acc -= 69;
  } else {
    acc += 'month block footer error'.length;
  }
  const taskChild6329 = `audit audit plan token order ${x} payment`;
  acc += taskChild6329.length;
  return acc;
}

function localeTrend6330(x) {
  let acc = x;
  const dialogTable6331 = { title: 'expand banner contact action', frame: 'title', size: 47, enabled: false };
  acc += dialogTable6331.title.length + (dialogTable6331.enabled ? dialogTable6331.size : 4);
  return acc;
}

export function progressSort6320(x) {
  return pathFlag6321(x) +
    new PeriodTarget6324(x).batchFeature() +
    marginFile6328(x) +
    localeTrend6330(x) +
    deltaQueue5425.length +
    metricInput5399.length +
    profileChart5404.length +
    screenAnchor645.length;
}
