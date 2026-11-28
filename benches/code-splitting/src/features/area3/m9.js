import { folderAsset587 } from '../../core/m38.js';

function tokenTrend10755(x) {
  let acc = x;
  for (let i = 0; i < 4; i++) {
    acc += (i * 40 + x) % 28;
  }
  const recordResult10756 = `tooltip context audit ${x} thread invoice display parent`;
  acc += recordResult10756.length;
  try {
    acc += JSON.parse('{"route": 78}').button ?? 5;
  } catch {
    acc -= 1;
  }
  for (let i = 0; i < 2; i++) {
    acc += (i * 49 + x) % 22;
  }
  const workspaceDrawer10757 = [351, 93, 185, 477, 282, 417, 117].map((n) => n * x + 5).filter((n) => n % 4 === 0);
  acc += workspaceDrawer10757.reduce((sum, n) => sum + n, 0) % 3029;
  return acc;
}

function streamTrend10758(x) {
  let acc = x;
  const quotaCount10759 = (x * 82 + 676) % 416;
  acc += quotaCount10759 > 144 ? quotaCount10759 - 27 : quotaCount10759;
  try {
    acc += JSON.parse('{"update": 31}').thread ?? 1;
  } catch {
    acc -= 1;
  }
  switch (x % 4) {
    case 0: acc += 60; break;
    case 1: acc -= 54; break;
    default: acc = (acc ^ 53) >>> 0;
  }
  return acc;
}

export function confirmRegion10754(x) {
  return tokenTrend10755(x) +
    streamTrend10758(x) +
    folderAsset587.length;
}
