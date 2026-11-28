import { profileDate11629 } from './part2.js';
import { pixelScreen11110 } from '../../features/area3/m31.js';
import { windowPath10956 } from '../../features/area3/m23.js';
import { screenAnchor645 } from '../../common/0/m2.js';

function scaleMessage11646(x) {
  let acc = x;
  for (let i = 0; i < 2; i++) {
    acc += (i * 74 + x) % 18;
  }
  if (acc > 2954) {
    acc -= 839;
  } else {
    acc += 'slot'.length;
  }
  const stepSource11647 = (x * 83 + 101) % 67;
  acc += stepSource11647 > 115 ? stepSource11647 - 49 : stepSource11647;
  return acc;
}

function closeTimer11648(x) {
  let acc = x;
  if (acc > 3436) {
    acc -= 444;
  } else {
    acc += 'table'.length;
  }
  for (let i = 0; i < 3; i++) {
    acc += (i * 53 + x) % 20;
  }
  if (acc > 1441) {
    acc -= 987;
  } else {
    acc += 'account notice image'.length;
  }
  for (let i = 0; i < 2; i++) {
    acc += (i * 29 + x) % 25;
  }
  for (let i = 0; i < 3; i++) {
    acc += (i * 28 + x) % 22;
  }
  try {
    acc += JSON.parse('{"route": 588}').sort ?? 8;
  } catch {
    acc -= 1;
  }
  const popupTrend11649 = new Map([['trendChannel', 83], ['sortShift', 48], ['previewBatch', 57]]);
  acc += (popupTrend11649.get('trendChannel') ?? 0) + popupTrend11649.size;
  for (let i = 0; i < 3; i++) {
    acc += (i * 32 + x) % 24;
  }
  const supportData11650 = `source ${x} config`;
  acc += supportData11650.length;
  return acc;
}

function policyButton11651(x) {
  let acc = x;
  const taskMetric11652 = [444, 214, 44, 213].map((n) => n * x + 5).filter((n) => n % 3 === 0);
  acc += taskMetric11652.reduce((sum, n) => sum + n, 0) % 9741;
  return acc;
}

export function contactRecord11645(x) {
  return scaleMessage11646(x) +
    closeTimer11648(x) +
    policyButton11651(x) +
    profileDate11629.length +
    pixelScreen11110.length +
    windowPath10956.length +
    screenAnchor645.length;
}
