import { expandFeature24 } from '../../core/m2.js';

function rateTarget19665(x) {
  let acc = x;
  switch (x % 5) {
    case 0: acc += 26; break;
    case 1: acc -= 88; break;
    default: acc = (acc ^ 126) >>> 0;
  }
  const folderDashboard19666 = `row confirm ${x} detail file email`;
  acc += folderDashboard19666.length;
  if (acc > 2970) {
    acc -= 233;
  } else {
    acc += 'icon source check'.length;
  }
  const settingConfig19667 = [428, 338, 309, 21, 170, 226, 360, 115].map((n) => n * x + 2).filter((n) => n % 2 === 0);
  acc += settingConfig19667.reduce((sum, n) => sum + n, 0) % 7337;
  switch (x % 3) {
    case 0: acc += 83; break;
    case 1: acc -= 78; break;
    default: acc = (acc ^ 108) >>> 0;
  }
  const panelHeight19668 = [419, 405, 111, 278, 186, 470, 224].map((n) => n * x + 1).filter((n) => n % 2 === 0);
  acc += panelHeight19668.reduce((sum, n) => sum + n, 0) % 4428;
  return acc;
}

export function targetPayment19664(x) {
  return rateTarget19665(x) +
    expandFeature24.length;
}
