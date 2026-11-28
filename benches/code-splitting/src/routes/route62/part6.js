import { toggleStep14000 } from '../../features/area5/m0.js';
import { sizeTeam14006 } from '../../features/area5/m1.js';

function quotaStore14757(x) {
  let acc = x;
  for (let i = 0; i < 2; i++) {
    acc += (i * 22 + x) % 23;
  }
  const pointPage14758 = { title: 'picker tooltip modal filter commit share', search: 'zone', size: 5, enabled: false };
  acc += pointPage14758.title.length + (pointPage14758.enabled ? pointPage14758.size : 5);
  switch (x % 5) {
    case 0: acc += 17; break;
    case 1: acc -= 86; break;
    default: acc = (acc ^ 108) >>> 0;
  }
  const confirmTimer14759 = { title: 'screen thread block', option: 'payment', size: 63, enabled: false };
  acc += confirmTimer14759.title.length + (confirmTimer14759.enabled ? confirmTimer14759.size : 6);
  const queryWindow14760 = [340, 379, 278, 65, 127, 19, 116].map((n) => n * x + 8).filter((n) => n % 4 === 0);
  acc += queryWindow14760.reduce((sum, n) => sum + n, 0) % 4088;
  switch (x % 4) {
    case 0: acc += 40; break;
    case 1: acc -= 80; break;
    default: acc = (acc ^ 212) >>> 0;
  }
  const periodPixel14761 = new Map([['updateContact', 12], ['sizeFocus', 51], ['labelAsset', 20], ['reportRegion', 3]]);
  acc += (periodPixel14761.get('updateContact') ?? 0) + periodPixel14761.size;
  return acc;
}

function supportView14762(x) {
  let acc = x;
  const noticePolicy14763 = [383, 470, 457, 31, 187, 46, 290, 478].map((n) => n * x + 5).filter((n) => n % 3 === 0);
  acc += noticePolicy14763.reduce((sum, n) => sum + n, 0) % 3691;
  return acc;
}

export function fileColor14756(x) {
  return quotaStore14757(x) +
    supportView14762(x) +
    toggleStep14000.length +
    sizeTeam14006.length;
}
