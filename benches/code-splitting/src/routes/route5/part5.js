import { pageChart6674 } from './part6.js';
import { headerPolicy5558 } from '../../features/area0/m15.js';
import { deltaQueue5425 } from '../../features/area0/m5.js';

function planOrder6685(x) {
  let acc = x;
  try {
    acc += JSON.parse('{"card": 824}').hover ?? 1;
  } catch {
    acc -= 1;
  }
  const sizeCancel6686 = new Map([['badgeProject', 43], ['workspaceCommit', 69]]);
  acc += (sizeCancel6686.get('badgeProject') ?? 0) + sizeCancel6686.size;
  try {
    acc += JSON.parse('{"timer": 667}').rule ?? 2;
  } catch {
    acc -= 1;
  }
  if (acc > 681) {
    acc -= 455;
  } else {
    acc += 'picker select parent'.length;
  }
  const shiftRoute6687 = `workspace ${x} input sort row banner format`;
  acc += shiftRoute6687.length;
  const queueComment6688 = (x * 34 + 781) % 436;
  acc += queueComment6688 > 51 ? queueComment6688 - 25 : queueComment6688;
  if (acc > 2734) {
    acc -= 422;
  } else {
    acc += 'workspace'.length;
  }
  return acc;
}

export function sortSchedule6684(x) {
  return planOrder6685(x) +
    pageChart6674.length +
    headerPolicy5558.length +
    deltaQueue5425.length;
}
