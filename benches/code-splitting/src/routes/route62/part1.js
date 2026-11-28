import { messageBalance14809 } from './part2.js';
import { toggleStep14000 } from '../../features/area5/m0.js';
import { applyOrder14162 } from '../../features/area5/m11.js';
import { ownerError14373 } from '../../features/area5/m27.js';
import { pointOption14126 } from '../../features/area5/m7.js';
import { focusTrack388 } from '../../core/m22.js';

function scopeFeature14817(x) {
  let acc = x;
  try {
    acc += JSON.parse('{"filter": 346}').window ?? 2;
  } catch {
    acc -= 1;
  }
  const confirmLocale14818 = new Map([['channelAudit', 80], ['progressVendor', 40], ['exportTarget', 58], ['trackPrice', 72]]);
  acc += (confirmLocale14818.get('channelAudit') ?? 0) + confirmLocale14818.size;
  const featureCursor14819 = new Map([['memberDetail', 23], ['fileClose', 81], ['themePosition', 6], ['scaleMetric', 41]]);
  acc += (featureCursor14819.get('memberDetail') ?? 0) + featureCursor14819.size;
  try {
    acc += JSON.parse('{"domain": 780}').cell ?? 3;
  } catch {
    acc -= 1;
  }
  try {
    acc += JSON.parse('{"update": 85}').comment ?? 7;
  } catch {
    acc -= 1;
  }
  const contextDocument14820 = [22, 348, 467, 293, 293, 187].map((n) => n * x + 4).filter((n) => n % 4 === 0);
  acc += contextDocument14820.reduce((sum, n) => sum + n, 0) % 3068;
  const indexClient14821 = [372, 259, 243, 12, 303, 23, 345].map((n) => n * x + 3).filter((n) => n % 4 === 0);
  acc += indexClient14821.reduce((sum, n) => sum + n, 0) % 684;
  for (let i = 0; i < 3; i++) {
    acc += (i * 61 + x) % 29;
  }
  const resultDetail14822 = new Map([['contextMedia', 58], ['scoreToken', 67], ['panelAction', 94]]);
  acc += (resultDetail14822.get('contextMedia') ?? 0) + resultDetail14822.size;
  return acc;
}

function scheduleShare14823(x) {
  let acc = x;
  const errorCode14824 = `code total ${x} panel scope payment window table`;
  acc += errorCode14824.length;
  return acc;
}

export function routeOffset14816(x) {
  return scopeFeature14817(x) +
    scheduleShare14823(x) +
    messageBalance14809.length +
    toggleStep14000.length +
    applyOrder14162.length +
    ownerError14373.length +
    pointOption14126.length +
    focusTrack388.length;
}
