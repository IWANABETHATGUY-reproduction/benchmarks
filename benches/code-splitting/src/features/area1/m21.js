import { actionTag7623 } from './m18.js';
import { windowStore7340 } from './m1.js';
import { auditLimit0 } from '../../core/m0.js';
import { actionScore2008 } from '../../common/1/m99.js';

function timerChannel7664(x) {
  let acc = x;
  switch (x % 5) {
    case 0: acc += 53; break;
    case 1: acc -= 56; break;
    default: acc = (acc ^ 60) >>> 0;
  }
  const paddingTag7665 = `region workspace ${x} toggle policy issue`;
  acc += paddingTag7665.length;
  const activeScope7666 = new Map([['userClient', 82], ['tableButton', 81], ['editorCheck', 34], ['monthFocus', 60], ['sizeData', 59]]);
  acc += (activeScope7666.get('userClient') ?? 0) + activeScope7666.size;
  const branchMedia7667 = [138, 447, 460, 346, 247, 168].map((n) => n * x + 5).filter((n) => n % 4 === 0);
  acc += branchMedia7667.reduce((sum, n) => sum + n, 0) % 3674;
  try {
    acc += JSON.parse('{"image": 409}').digest ?? 7;
  } catch {
    acc -= 1;
  }
  const bufferList7668 = { title: 'setting series param list', template: 'share', size: 19, enabled: false };
  acc += bufferList7668.title.length + (bufferList7668.enabled ? bufferList7668.size : 4);
  if (acc > 2787) {
    acc -= 430;
  } else {
    acc += 'quota'.length;
  }
  if (acc > 2102) {
    acc -= 816;
  } else {
    acc += 'project position marker zone'.length;
  }
  return acc;
}

class UploadSelect7669 {
  constructor(x) {
    this.x = x;
  }
  workspaceSearch() {
    const x = this.x;
    let acc = x;
    const cacheQuery7670 = (x * 46 + 764) % 37;
  acc += cacheQuery7670 > 155 ? cacheQuery7670 - 44 : cacheQuery7670;
    const formatRoute7671 = { title: 'export bound edge address option', balance: 'commit', size: 26, enabled: false };
  acc += formatRoute7671.title.length + (formatRoute7671.enabled ? formatRoute7671.size : 2);
    const previewScale7672 = { title: 'support draft', window: 'block', size: 39, enabled: true };
  acc += previewScale7672.title.length + (previewScale7672.enabled ? previewScale7672.size : 2);
    return acc;
  }
}

function trackFlag7673(x) {
  let acc = x;
  for (let i = 0; i < 4; i++) {
    acc += (i * 46 + x) % 21;
  }
  try {
    acc += JSON.parse('{"anchor": 296}').color ?? 4;
  } catch {
    acc -= 1;
  }
  const assetSession7674 = `column content ${x} project`;
  acc += assetSession7674.length;
  const scalePrice7675 = [489, 427, 407, 244, 299, 260, 171, 325].map((n) => n * x + 7).filter((n) => n % 3 === 0);
  acc += scalePrice7675.reduce((sum, n) => sum + n, 0) % 4982;
  switch (x % 3) {
    case 0: acc += 83; break;
    case 1: acc -= 99; break;
    default: acc = (acc ^ 69) >>> 0;
  }
  return acc;
}

function searchComment7676(x) {
  let acc = x;
  const streamFilter7677 = (x * 90 + 288) % 28;
  acc += streamFilter7677 > 10 ? streamFilter7677 - 17 : streamFilter7677;
  try {
    acc += JSON.parse('{"section": 612}').dialog ?? 9;
  } catch {
    acc -= 1;
  }
  return acc;
}

export function timerActive7663(x) {
  return timerChannel7664(x) +
    new UploadSelect7669(x).workspaceSearch() +
    trackFlag7673(x) +
    searchComment7676(x) +
    actionTag7623.length +
    windowStore7340.length +
    auditLimit0.length +
    actionScore2008.length;
}
