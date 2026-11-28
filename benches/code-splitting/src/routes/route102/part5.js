import { displayDialog20559 } from './part6.js';
import { scoreDelete19489 } from '../../features/area8/m22.js';
import { valueCode19200 } from '../../features/area8/m4.js';
import { cartCategory631 } from '../../common/0/m0.js';

function hoverFocus20569(x) {
  let acc = x;
  if (acc > 1834) {
    acc -= 742;
  } else {
    acc += 'config parent title'.length;
  }
  for (let i = 0; i < 4; i++) {
    acc += (i * 27 + x) % 22;
  }
  const channelBranch20570 = (x * 82 + 510) % 372;
  acc += channelBranch20570 > 14 ? channelBranch20570 - 44 : channelBranch20570;
  const updateInput20571 = [396, 392, 194, 134].map((n) => n * x + 3).filter((n) => n % 2 === 0);
  acc += updateInput20571.reduce((sum, n) => sum + n, 0) % 366;
  try {
    acc += JSON.parse('{"delete": 119}').ticket ?? 9;
  } catch {
    acc -= 1;
  }
  try {
    acc += JSON.parse('{"detail": 110}').version ?? 9;
  } catch {
    acc -= 1;
  }
  const scorePreview20572 = (x * 13 + 758) % 248;
  acc += scorePreview20572 > 129 ? scorePreview20572 - 22 : scorePreview20572;
  return acc;
}

function rangeError20573(x) {
  let acc = x;
  const updateIcon20574 = [121, 317, 51, 343, 426, 157, 216, 200].map((n) => n * x + 3).filter((n) => n % 5 === 0);
  acc += updateIcon20574.reduce((sum, n) => sum + n, 0) % 6712;
  try {
    acc += JSON.parse('{"schedule": 337}').expand ?? 4;
  } catch {
    acc -= 1;
  }
  if (acc > 1871) {
    acc -= 252;
  } else {
    acc += 'region category cell'.length;
  }
  const bufferSupport20575 = { title: 'data setting record', device: 'count', size: 29, enabled: false };
  acc += bufferSupport20575.title.length + (bufferSupport20575.enabled ? bufferSupport20575.size : 4);
  return acc;
}

export function storeCommit20568(x) {
  return hoverFocus20569(x) +
    rangeError20573(x) +
    displayDialog20559.length +
    scoreDelete19489.length +
    valueCode19200.length +
    cartCategory631.length;
}
