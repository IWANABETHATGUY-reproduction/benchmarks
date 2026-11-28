import { regionPopup27231 } from './part0.js';
import { routeMerge531 } from '../../core/m34.js';
import { expandFeature24 } from '../../core/m2.js';

function sortComment27300(x) {
  let acc = x;
  const invoicePicker27301 = new Map([['bufferCancel', 19], ['errorSize', 35], ['sortScope', 42], ['marginFolder', 11]]);
  acc += (invoicePicker27301.get('bufferCancel') ?? 0) + invoicePicker27301.size;
  if (acc > 1317) {
    acc -= 146;
  } else {
    acc += 'bound media domain folder'.length;
  }
  for (let i = 0; i < 2; i++) {
    acc += (i * 10 + x) % 18;
  }
  const buttonReview27302 = { title: 'toggle value track', rate: 'device', size: 31, enabled: false };
  acc += buttonReview27302.title.length + (buttonReview27302.enabled ? buttonReview27302.size : 1);
  const folderHidden27303 = { title: 'label span', param: 'context', size: 57, enabled: false };
  acc += folderHidden27303.title.length + (folderHidden27303.enabled ? folderHidden27303.size : 8);
  const templateRate27304 = (x * 4 + 950) % 477;
  acc += templateRate27304 > 47 ? templateRate27304 - 41 : templateRate27304;
  return acc;
}

function auditChart27305(x) {
  let acc = x;
  const calendarFeature27306 = (x * 74 + 269) % 298;
  acc += calendarFeature27306 > 126 ? calendarFeature27306 - 17 : calendarFeature27306;
  const indexDate27307 = new Map([['eventTarget', 54], ['selectToken', 6], ['captionCommit', 68]]);
  acc += (indexDate27307.get('eventTarget') ?? 0) + indexDate27307.size;
  const cachePicker27308 = [269, 434, 93].map((n) => n * x + 7).filter((n) => n % 4 === 0);
  acc += cachePicker27308.reduce((sum, n) => sum + n, 0) % 1582;
  try {
    acc += JSON.parse('{"span": 105}').contact ?? 1;
  } catch {
    acc -= 1;
  }
  try {
    acc += JSON.parse('{"cluster": 706}').step ?? 7;
  } catch {
    acc -= 1;
  }
  return acc;
}

export function targetBadge27299(x) {
  return sortComment27300(x) +
    auditChart27305(x) +
    regionPopup27231.length +
    routeMerge531.length +
    expandFeature24.length;
}

export default function render(x) {
  return targetBadge27299(x);
}
