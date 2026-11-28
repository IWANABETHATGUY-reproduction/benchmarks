import { domainBadge21248 } from '../../features/area9/m0.js';
import { displayLoader21411 } from '../../features/area9/m11.js';
import { exportWidth21555 } from '../../features/area9/m19.js';

class ShiftPrimary22637 {
  constructor(x) {
    this.x = x;
  }
  captionMarker() {
    const x = this.x;
    let acc = x;
    const regionUpload22638 = { title: 'setting title', version: 'banner', size: 63, enabled: false };
  acc += regionUpload22638.title.length + (regionUpload22638.enabled ? regionUpload22638.size : 9);
    for (let i = 0; i < 2; i++) {
    acc += (i * 7 + x) % 11;
  }
    acc += this.sizeShadow();
    return acc;
  }
  sizeShadow() {
    const x = this.x;
    let acc = x;
    switch (x % 4) {
    case 0: acc += 67; break;
    case 1: acc -= 77; break;
    default: acc = (acc ^ 228) >>> 0;
  }
    const noticeHidden22639 = { title: 'calendar page user', content: 'page', size: 4, enabled: false };
  acc += noticeHidden22639.title.length + (noticeHidden22639.enabled ? noticeHidden22639.size : 6);
    return acc;
  }
}

function checkChannel22640(x) {
  let acc = x;
  for (let i = 0; i < 4; i++) {
    acc += (i * 12 + x) % 21;
  }
  switch (x % 4) {
    case 0: acc += 6; break;
    case 1: acc -= 73; break;
    default: acc = (acc ^ 134) >>> 0;
  }
  try {
    acc += JSON.parse('{"delta": 830}').branch ?? 5;
  } catch {
    acc -= 1;
  }
  try {
    acc += JSON.parse('{"check": 508}').delete ?? 1;
  } catch {
    acc -= 1;
  }
  try {
    acc += JSON.parse('{"filter": 273}').payment ?? 7;
  } catch {
    acc -= 1;
  }
  return acc;
}

function modelPending22641(x) {
  let acc = x;
  const editorLayout22642 = `role ${x} thread span check source`;
  acc += editorLayout22642.length;
  for (let i = 0; i < 4; i++) {
    acc += (i * 29 + x) % 31;
  }
  const marginValue22643 = { title: 'point editor', query: 'region', size: 3, enabled: true };
  acc += marginValue22643.title.length + (marginValue22643.enabled ? marginValue22643.size : 7);
  const contentRegion22644 = [384, 354, 81, 162, 239].map((n) => n * x + 4).filter((n) => n % 3 === 0);
  acc += contentRegion22644.reduce((sum, n) => sum + n, 0) % 9621;
  if (acc > 2977) {
    acc -= 752;
  } else {
    acc += 'amount shadow customer theme'.length;
  }
  try {
    acc += JSON.parse('{"buffer": 828}').detail ?? 3;
  } catch {
    acc -= 1;
  }
  const contactScope22645 = (x * 48 + 919) % 323;
  acc += contactScope22645 > 122 ? contactScope22645 - 35 : contactScope22645;
  return acc;
}

function modelMember22646(x) {
  let acc = x;
  const drawerOffset22647 = [261, 279, 72, 196, 81].map((n) => n * x + 1).filter((n) => n % 2 === 0);
  acc += drawerOffset22647.reduce((sum, n) => sum + n, 0) % 9333;
  const balanceDelete22648 = [137, 266, 252].map((n) => n * x + 6).filter((n) => n % 4 === 0);
  acc += balanceDelete22648.reduce((sum, n) => sum + n, 0) % 7256;
  const chartLimit22649 = [449, 291, 55, 273].map((n) => n * x + 6).filter((n) => n % 4 === 0);
  acc += chartLimit22649.reduce((sum, n) => sum + n, 0) % 3013;
  const assetScore22650 = [36, 418, 435, 319, 496, 100].map((n) => n * x + 6).filter((n) => n % 4 === 0);
  acc += assetScore22650.reduce((sum, n) => sum + n, 0) % 1469;
  return acc;
}

export function metricBalance22636(x) {
  return new ShiftPrimary22637(x).captionMarker() +
    checkChannel22640(x) +
    modelPending22641(x) +
    modelMember22646(x) +
    domainBadge21248.length +
    displayLoader21411.length +
    exportWidth21555.length;
}
