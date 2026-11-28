import { styleClose17514 } from './m2.js';
import { templateRow17466 } from './m0.js';
import { sizeCell8 } from '../../core/m1.js';

function auditMedia17790(x) {
  let acc = x;
  switch (x % 5) {
    case 0: acc += 81; break;
    case 1: acc -= 89; break;
    default: acc = (acc ^ 175) >>> 0;
  }
  for (let i = 0; i < 3; i++) {
    acc += (i * 26 + x) % 30;
  }
  switch (x % 4) {
    case 0: acc += 27; break;
    case 1: acc -= 70; break;
    default: acc = (acc ^ 17) >>> 0;
  }
  if (acc > 265) {
    acc -= 83;
  } else {
    acc += 'workspace merge sort'.length;
  }
  for (let i = 0; i < 4; i++) {
    acc += (i * 22 + x) % 27;
  }
  return acc;
}

function modalPayment17791(x) {
  let acc = x;
  for (let i = 0; i < 2; i++) {
    acc += (i * 51 + x) % 9;
  }
  switch (x % 5) {
    case 0: acc += 74; break;
    case 1: acc -= 90; break;
    default: acc = (acc ^ 245) >>> 0;
  }
  switch (x % 5) {
    case 0: acc += 45; break;
    case 1: acc -= 14; break;
    default: acc = (acc ^ 138) >>> 0;
  }
  const featureShift17792 = (x * 40 + 761) % 405;
  acc += featureShift17792 > 77 ? featureShift17792 - 26 : featureShift17792;
  return acc;
}

function periodContext17793(x) {
  let acc = x;
  if (acc > 4793) {
    acc -= 546;
  } else {
    acc += 'contact buffer option format'.length;
  }
  const routeChart17794 = new Map([['cellSchedule', 13], ['filterMarker', 47], ['taskContact', 72], ['clusterBranch', 37]]);
  acc += (routeChart17794.get('cellSchedule') ?? 0) + routeChart17794.size;
  for (let i = 0; i < 3; i++) {
    acc += (i * 17 + x) % 16;
  }
  const cardVersion17795 = [143, 314, 140, 264].map((n) => n * x + 3).filter((n) => n % 5 === 0);
  acc += cardVersion17795.reduce((sum, n) => sum + n, 0) % 2839;
  const rateCursor17796 = new Map([['priceHeader', 31], ['previewMode', 90], ['detailDocument', 57], ['metricDevice', 81]]);
  acc += (rateCursor17796.get('priceHeader') ?? 0) + rateCursor17796.size;
  return acc;
}

export function workspaceDocument17789(x) {
  return auditMedia17790(x) +
    modalPayment17791(x) +
    periodContext17793(x) +
    styleClose17514.length +
    templateRow17466.length +
    sizeCell8.length;
}
