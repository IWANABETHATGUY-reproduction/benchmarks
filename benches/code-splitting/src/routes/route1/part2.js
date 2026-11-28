import { issueDate6184 } from './part3.js';
import { metricInput5399 } from '../../features/area0/m1.js';
import { searchMedia5419 } from '../../features/area0/m4.js';
import { dateLocale1025 } from '../../common/0/m29.js';

function exportFilter6195(x) {
  let acc = x;
  for (let i = 0; i < 2; i++) {
    acc += (i * 6 + x) % 26;
  }
  const shareScale6196 = [489, 500, 232, 478, 274, 150].map((n) => n * x + 3).filter((n) => n % 5 === 0);
  acc += shareScale6196.reduce((sum, n) => sum + n, 0) % 9035;
  switch (x % 3) {
    case 0: acc += 4; break;
    case 1: acc -= 54; break;
    default: acc = (acc ^ 113) >>> 0;
  }
  for (let i = 0; i < 4; i++) {
    acc += (i * 6 + x) % 14;
  }
  try {
    acc += JSON.parse('{"header": 818}').rule ?? 5;
  } catch {
    acc -= 1;
  }
  const targetPadding6197 = (x * 42 + 543) % 229;
  acc += targetPadding6197 > 183 ? targetPadding6197 - 6 : targetPadding6197;
  const scoreMessage6198 = new Map([['routeCaption', 54], ['viewTimer', 50], ['buttonMode', 43]]);
  acc += (scoreMessage6198.get('routeCaption') ?? 0) + scoreMessage6198.size;
  for (let i = 0; i < 3; i++) {
    acc += (i * 14 + x) % 14;
  }
  for (let i = 0; i < 2; i++) {
    acc += (i * 63 + x) % 17;
  }
  return acc;
}

function sessionPrimary6199(x) {
  let acc = x;
  const sizeSelect6200 = (x * 48 + 612) % 198;
  acc += sizeSelect6200 > 97 ? sizeSelect6200 - 33 : sizeSelect6200;
  const regionOffset6201 = (x * 68 + 793) % 84;
  acc += regionOffset6201 > 136 ? regionOffset6201 - 22 : regionOffset6201;
  return acc;
}

export function channelFile6194(x) {
  return exportFilter6195(x) +
    sessionPrimary6199(x) +
    issueDate6184.length +
    metricInput5399.length +
    searchMedia5419.length +
    dateLocale1025.length;
}
