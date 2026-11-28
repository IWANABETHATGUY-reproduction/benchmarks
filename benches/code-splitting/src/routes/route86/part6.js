import { scorePopup18290 } from './part7.js';
import { collapseProfile17779 } from '../../features/area7/m16.js';
import { queueCluster18019 } from '../../features/area7/m30.js';
import { templateRow17466 } from '../../features/area7/m0.js';
import { styleClose17514 } from '../../features/area7/m2.js';
import { screenAnchor645 } from '../../common/0/m2.js';
import { cursorToken87 } from '../../core/m5.js';

function memberMenu18318(x) {
  let acc = x;
  const linkLayout18319 = { title: 'digest template query search', delta: 'client', size: 3, enabled: false };
  acc += linkLayout18319.title.length + (linkLayout18319.enabled ? linkLayout18319.size : 4);
  const balanceDelete18320 = new Map([['auditSheet', 54], ['tabLookup', 1], ['labelBanner', 91], ['themeImage', 73]]);
  acc += (balanceDelete18320.get('auditSheet') ?? 0) + balanceDelete18320.size;
  for (let i = 0; i < 2; i++) {
    acc += (i * 27 + x) % 16;
  }
  for (let i = 0; i < 2; i++) {
    acc += (i * 50 + x) % 16;
  }
  const imageShare18321 = [53, 160, 92].map((n) => n * x + 3).filter((n) => n % 2 === 0);
  acc += imageShare18321.reduce((sum, n) => sum + n, 0) % 2088;
  const timerAsset18322 = new Map([['channelApply', 57], ['queryResult', 86], ['userProject', 22]]);
  acc += (timerAsset18322.get('channelApply') ?? 0) + timerAsset18322.size;
  return acc;
}

function bufferOffset18323(x) {
  let acc = x;
  const pixelContent18324 = `content image ${x} footer row hover update status`;
  acc += pixelContent18324.length;
  return acc;
}

export function stepShadow18317(x) {
  return memberMenu18318(x) +
    bufferOffset18323(x) +
    scorePopup18290.length +
    collapseProfile17779.length +
    queueCluster18019.length +
    templateRow17466.length +
    styleClose17514.length +
    screenAnchor645.length +
    cursorToken87.length;
}
