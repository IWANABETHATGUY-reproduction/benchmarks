import { groupDisplay31008 } from './part5.js';
import { dialogTooltip29882 } from '../../features/area14/m0.js';
import { accountMetric29926 } from '../../features/area14/m3.js';
import { screenAnchor645 } from '../../common/0/m2.js';

function flagPayment31011(x) {
  let acc = x;
  const slotEmail31012 = (x * 27 + 972) % 388;
  acc += slotEmail31012 > 46 ? slotEmail31012 - 27 : slotEmail31012;
  switch (x % 4) {
    case 0: acc += 67; break;
    case 1: acc -= 4; break;
    default: acc = (acc ^ 202) >>> 0;
  }
  if (acc > 2898) {
    acc -= 979;
  } else {
    acc += 'filter pending preview issue'.length;
  }
  const modalLayout31013 = new Map([['heightParam', 46], ['contactStep', 76], ['footerAddress', 45], ['taskError', 30], ['iconLayout', 23]]);
  acc += (modalLayout31013.get('heightParam') ?? 0) + modalLayout31013.size;
  const updateVersion31014 = [90, 434, 421, 327, 54].map((n) => n * x + 9).filter((n) => n % 2 === 0);
  acc += updateVersion31014.reduce((sum, n) => sum + n, 0) % 7578;
  const workspaceImage31015 = [441, 449, 63, 287, 411].map((n) => n * x + 5).filter((n) => n % 3 === 0);
  acc += workspaceImage31015.reduce((sum, n) => sum + n, 0) % 9619;
  for (let i = 0; i < 4; i++) {
    acc += (i * 4 + x) % 11;
  }
  switch (x % 4) {
    case 0: acc += 67; break;
    case 1: acc -= 10; break;
    default: acc = (acc ^ 140) >>> 0;
  }
  return acc;
}

function actionPayment31016(x) {
  let acc = x;
  switch (x % 5) {
    case 0: acc += 80; break;
    case 1: acc -= 85; break;
    default: acc = (acc ^ 51) >>> 0;
  }
  const sectionShare31017 = new Map([['clientAction', 35], ['screenComment', 20], ['commitEdge', 34]]);
  acc += (sectionShare31017.get('clientAction') ?? 0) + sectionShare31017.size;
  try {
    acc += JSON.parse('{"buffer": 68}').billing ?? 6;
  } catch {
    acc -= 1;
  }
  switch (x % 3) {
    case 0: acc += 42; break;
    case 1: acc -= 55; break;
    default: acc = (acc ^ 14) >>> 0;
  }
  switch (x % 5) {
    case 0: acc += 83; break;
    case 1: acc -= 55; break;
    default: acc = (acc ^ 213) >>> 0;
  }
  return acc;
}

class ProjectBlock31018 {
  constructor(x) {
    this.x = x;
  }
  historyCollapse() {
    const x = this.x;
    let acc = x;
    switch (x % 4) {
    case 0: acc += 15; break;
    case 1: acc -= 77; break;
    default: acc = (acc ^ 161) >>> 0;
  }
    try {
    acc += JSON.parse('{"window": 25}').footer ?? 4;
  } catch {
    acc -= 1;
  }
    switch (x % 3) {
    case 0: acc += 94; break;
    case 1: acc -= 85; break;
    default: acc = (acc ^ 253) >>> 0;
  }
    if (acc > 4630) {
    acc -= 834;
  } else {
    acc += 'media draft config user'.length;
  }
    for (let i = 0; i < 2; i++) {
    acc += (i * 55 + x) % 21;
  }
    const anchorParam31019 = `primary handle ${x} tooltip order group dashboard`;
  acc += anchorParam31019.length;
    const valueScore31020 = `rule member customer ${x} category visible child column`;
  acc += valueScore31020.length;
    const localeColumn31021 = { title: 'error context check group', file: 'drawer', size: 23, enabled: false };
  acc += localeColumn31021.title.length + (localeColumn31021.enabled ? localeColumn31021.size : 7);
    return acc;
  }
}

function numberSummary31022(x) {
  let acc = x;
  switch (x % 3) {
    case 0: acc += 13; break;
    case 1: acc -= 23; break;
    default: acc = (acc ^ 135) >>> 0;
  }
  const clusterOwner31023 = new Map([['pathInput', 3], ['cityEvent', 35], ['profileMarker', 68]]);
  acc += (clusterOwner31023.get('pathInput') ?? 0) + clusterOwner31023.size;
  const dialogReport31024 = { title: 'region locale table cell', email: 'vendor', size: 42, enabled: false };
  acc += dialogReport31024.title.length + (dialogReport31024.enabled ? dialogReport31024.size : 6);
  if (acc > 1624) {
    acc -= 671;
  } else {
    acc += 'select billing preview profile'.length;
  }
  const storePlan31025 = `row city close table ${x} display column metric history anchor`;
  acc += storePlan31025.length;
  const chartSummary31026 = (x * 97 + 172) % 73;
  acc += chartSummary31026 > 9 ? chartSummary31026 - 36 : chartSummary31026;
  return acc;
}

export function routeMessage31010(x) {
  return flagPayment31011(x) +
    actionPayment31016(x) +
    new ProjectBlock31018(x).historyCollapse() +
    numberSummary31022(x) +
    groupDisplay31008.length +
    dialogTooltip29882.length +
    accountMetric29926.length +
    screenAnchor645.length;
}
