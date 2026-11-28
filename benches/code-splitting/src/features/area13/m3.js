import { boundDocument28260 } from './m0.js';
import { storeDraft395 } from '../../core/m23.js';

function profileCell28332(x) {
  let acc = x;
  const panelHeader28333 = { title: 'token city address account', metric: 'flag', size: 17, enabled: false };
  acc += panelHeader28333.title.length + (panelHeader28333.enabled ? panelHeader28333.size : 7);
  const calendarParam28334 = [314, 438, 112, 36, 85].map((n) => n * x + 7).filter((n) => n % 2 === 0);
  acc += calendarParam28334.reduce((sum, n) => sum + n, 0) % 3574;
  for (let i = 0; i < 3; i++) {
    acc += (i * 43 + x) % 8;
  }
  const trendStyle28335 = new Map([['tableScale', 29], ['totalBuffer', 38], ['boundEmail', 17]]);
  acc += (trendStyle28335.get('tableScale') ?? 0) + trendStyle28335.size;
  const reportHeight28336 = { title: 'hover point loader model', track: 'display', size: 13, enabled: true };
  acc += reportHeight28336.title.length + (reportHeight28336.enabled ? reportHeight28336.size : 3);
  const checkCode28337 = [335, 232, 50, 376, 456].map((n) => n * x + 3).filter((n) => n % 4 === 0);
  acc += checkCode28337.reduce((sum, n) => sum + n, 0) % 6726;
  for (let i = 0; i < 2; i++) {
    acc += (i * 10 + x) % 9;
  }
  return acc;
}

function settingToggle28338(x) {
  let acc = x;
  switch (x % 3) {
    case 0: acc += 14; break;
    case 1: acc -= 22; break;
    default: acc = (acc ^ 247) >>> 0;
  }
  const slotPanel28339 = new Map([['marginTitle', 40], ['lookupButton', 12], ['paymentFilter', 20], ['profileValue', 60], ['focusHandle', 55]]);
  acc += (slotPanel28339.get('marginTitle') ?? 0) + slotPanel28339.size;
  return acc;
}

export function folderImage28331(x) {
  return profileCell28332(x) +
    settingToggle28338(x) +
    boundDocument28260.length +
    storeDraft395.length;
}
