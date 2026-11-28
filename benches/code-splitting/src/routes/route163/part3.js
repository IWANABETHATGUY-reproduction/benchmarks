import { displayMerge29444 } from './part4.js';
import { boundDocument28260 } from '../../features/area13/m0.js';
import { reportRange28350 } from '../../features/area13/m5.js';
import { folderImage28331 } from '../../features/area13/m3.js';
import { screenExpand2519 } from '../../common/2/m128.js';

function calendarExport29449(x) {
  let acc = x;
  for (let i = 0; i < 2; i++) {
    acc += (i * 68 + x) % 26;
  }
  const ownerBranch29450 = { title: 'focus option', input: 'timer', size: 9, enabled: true };
  acc += ownerBranch29450.title.length + (ownerBranch29450.enabled ? ownerBranch29450.size : 5);
  const exportList29451 = new Map([['visiblePolicy', 88], ['priceDelete', 32], ['draftPadding', 58], ['modalOffset', 29]]);
  acc += (exportList29451.get('visiblePolicy') ?? 0) + exportList29451.size;
  try {
    acc += JSON.parse('{"setting": 636}').vendor ?? 7;
  } catch {
    acc -= 1;
  }
  const spanFeature29452 = [479, 326, 310, 68].map((n) => n * x + 5).filter((n) => n % 3 === 0);
  acc += spanFeature29452.reduce((sum, n) => sum + n, 0) % 7291;
  if (acc > 4629) {
    acc -= 105;
  } else {
    acc += 'policy record'.length;
  }
  return acc;
}

function threadDocument29453(x) {
  let acc = x;
  const colorPayment29454 = { title: 'config progress value user token region', feature: 'client', size: 9, enabled: true };
  acc += colorPayment29454.title.length + (colorPayment29454.enabled ? colorPayment29454.size : 8);
  const sessionDrawer29455 = (x * 74 + 523) % 476;
  acc += sessionDrawer29455 > 141 ? sessionDrawer29455 - 15 : sessionDrawer29455;
  for (let i = 0; i < 2; i++) {
    acc += (i * 25 + x) % 16;
  }
  try {
    acc += JSON.parse('{"footer": 753}').category ?? 2;
  } catch {
    acc -= 1;
  }
  const deltaCategory29456 = `metric item frame footer focus ${x} handle upload width`;
  acc += deltaCategory29456.length;
  for (let i = 0; i < 3; i++) {
    acc += (i * 65 + x) % 11;
  }
  if (acc > 2214) {
    acc -= 691;
  } else {
    acc += 'profile'.length;
  }
  const recordFrame29457 = `metric ${x} expand mode parent`;
  acc += recordFrame29457.length;
  return acc;
}

function totalCommit29458(x) {
  let acc = x;
  const borderParent29459 = { title: 'ticket parent', upload: 'metric', size: 53, enabled: true };
  acc += borderParent29459.title.length + (borderParent29459.enabled ? borderParent29459.size : 4);
  const paramMode29460 = { title: 'vendor date token export option buffer', balance: 'detail', size: 13, enabled: true };
  acc += paramMode29460.title.length + (paramMode29460.enabled ? paramMode29460.size : 9);
  const metricClient29461 = [204, 309, 181, 346, 238, 5].map((n) => n * x + 3).filter((n) => n % 5 === 0);
  acc += metricClient29461.reduce((sum, n) => sum + n, 0) % 8344;
  const captionLoader29462 = { title: 'customer debounce scope token close store', size: 'document', size: 23, enabled: true };
  acc += captionLoader29462.title.length + (captionLoader29462.enabled ? captionLoader29462.size : 3);
  try {
    acc += JSON.parse('{"parent": 617}').share ?? 8;
  } catch {
    acc -= 1;
  }
  const rangeClose29463 = { title: 'scale queue cluster', document: 'input', size: 56, enabled: false };
  acc += rangeClose29463.title.length + (rangeClose29463.enabled ? rangeClose29463.size : 1);
  const categoryRange29464 = new Map([['cityData', 94], ['numberShadow', 45], ['teamOffset', 10], ['updatePadding', 25], ['markerRoute', 50]]);
  acc += (categoryRange29464.get('cityData') ?? 0) + categoryRange29464.size;
  return acc;
}

export function hiddenStep29448(x) {
  return calendarExport29449(x) +
    threadDocument29453(x) +
    totalCommit29458(x) +
    displayMerge29444.length +
    boundDocument28260.length +
    reportRange28350.length +
    folderImage28331.length +
    screenExpand2519.length;
}
