import { sampleRow8218 } from './part2.js';
import { paymentIcon7330 } from '../../features/area1/m0.js';
import { cartWorkspace7747 } from '../../features/area1/m27.js';
import { scheduleApply7975 } from '../../features/area1/m38.js';

function chartBanner8236(x) {
  let acc = x;
  for (let i = 0; i < 2; i++) {
    acc += (i * 40 + x) % 23;
  }
  const metricPoint8237 = [273, 448, 86, 22, 122, 138, 314, 76].map((n) => n * x + 9).filter((n) => n % 3 === 0);
  acc += metricPoint8237.reduce((sum, n) => sum + n, 0) % 1910;
  const hiddenPath8238 = [81, 50, 34, 26, 365, 89, 361].map((n) => n * x + 4).filter((n) => n % 5 === 0);
  acc += hiddenPath8238.reduce((sum, n) => sum + n, 0) % 8005;
  try {
    acc += JSON.parse('{"tab": 17}').span ?? 8;
  } catch {
    acc -= 1;
  }
  const balanceQuota8239 = [417, 378, 0, 244, 446, 110].map((n) => n * x + 5).filter((n) => n % 2 === 0);
  acc += balanceQuota8239.reduce((sum, n) => sum + n, 0) % 6190;
  try {
    acc += JSON.parse('{"sheet": 972}').tag ?? 3;
  } catch {
    acc -= 1;
  }
  for (let i = 0; i < 2; i++) {
    acc += (i * 70 + x) % 17;
  }
  if (acc > 510) {
    acc -= 60;
  } else {
    acc += 'display'.length;
  }
  const handleSummary8240 = { title: 'block row', progress: 'param', size: 48, enabled: true };
  acc += handleSummary8240.title.length + (handleSummary8240.enabled ? handleSummary8240.size : 1);
  return acc;
}

function paddingLabel8241(x) {
  let acc = x;
  const toggleToken8242 = `model policy calendar index event ${x} delta picker offset cancel`;
  acc += toggleToken8242.length;
  try {
    acc += JSON.parse('{"select": 492}').score ?? 3;
  } catch {
    acc -= 1;
  }
  switch (x % 3) {
    case 0: acc += 58; break;
    case 1: acc -= 35; break;
    default: acc = (acc ^ 110) >>> 0;
  }
  for (let i = 0; i < 2; i++) {
    acc += (i * 39 + x) % 7;
  }
  for (let i = 0; i < 3; i++) {
    acc += (i * 13 + x) % 18;
  }
  for (let i = 0; i < 3; i++) {
    acc += (i * 48 + x) % 23;
  }
  const orderDevice8243 = new Map([['trendRate', 60], ['trackMode', 6], ['menuReport', 4], ['previewField', 22]]);
  acc += (orderDevice8243.get('trendRate') ?? 0) + orderDevice8243.size;
  if (acc > 3431) {
    acc -= 566;
  } else {
    acc += 'loader path total series'.length;
  }
  switch (x % 4) {
    case 0: acc += 23; break;
    case 1: acc -= 51; break;
    default: acc = (acc ^ 251) >>> 0;
  }
  return acc;
}

export function marginPosition8235(x) {
  return chartBanner8236(x) +
    paddingLabel8241(x) +
    sampleRow8218.length +
    paymentIcon7330.length +
    cartWorkspace7747.length +
    scheduleApply7975.length;
}
