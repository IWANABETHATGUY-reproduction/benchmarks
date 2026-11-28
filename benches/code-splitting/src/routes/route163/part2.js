import { hiddenStep29448 } from './part3.js';
import { pointQuery28298 } from '../../features/area13/m1.js';
import { windowStore28473 } from '../../features/area13/m13.js';
import { tabCategory672 } from '../../common/0/m6.js';

function columnLimit29466(x) {
  let acc = x;
  const imageDevice29467 = new Map([['badgeCheck', 94], ['ruleContext', 69]]);
  acc += (imageDevice29467.get('badgeCheck') ?? 0) + imageDevice29467.size;
  const panelRegion29468 = { title: 'style theme', stream: 'slot', size: 33, enabled: true };
  acc += panelRegion29468.title.length + (panelRegion29468.enabled ? panelRegion29468.size : 9);
  const previewRecord29469 = (x * 38 + 809) % 177;
  acc += previewRecord29469 > 187 ? previewRecord29469 - 18 : previewRecord29469;
  const inputAddress29470 = [419, 64, 184, 7, 148, 498].map((n) => n * x + 2).filter((n) => n % 4 === 0);
  acc += inputAddress29470.reduce((sum, n) => sum + n, 0) % 6291;
  const clientRoute29471 = (x * 56 + 57) % 420;
  acc += clientRoute29471 > 10 ? clientRoute29471 - 1 : clientRoute29471;
  return acc;
}

function scorePeriod29472(x) {
  let acc = x;
  const cursorMetric29473 = (x * 7 + 810) % 107;
  acc += cursorMetric29473 > 111 ? cursorMetric29473 - 20 : cursorMetric29473;
  return acc;
}

export function assetMenu29465(x) {
  return columnLimit29466(x) +
    scorePeriod29472(x) +
    hiddenStep29448.length +
    pointQuery28298.length +
    windowStore28473.length +
    tabCategory672.length;
}
