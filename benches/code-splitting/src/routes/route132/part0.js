import { shadowSelect25308 } from './part1.js';
import { localeEvent24683 } from '../../features/area11/m5.js';
import { configGroup25159 } from '../../features/area11/m35.js';
import { resultPayment24656 } from '../../features/area11/m4.js';
import { cartCategory631 } from '../../common/0/m0.js';

class OwnerConfirm25327 {
  constructor(x) {
    this.x = x;
  }
  popupView() {
    const x = this.x;
    let acc = x;
    const captionSlot25328 = (x * 31 + 29) % 368;
  acc += captionSlot25328 > 22 ? captionSlot25328 - 43 : captionSlot25328;
    if (acc > 1396) {
    acc -= 219;
  } else {
    acc += 'policy input'.length;
  }
    const slotCalendar25329 = { title: 'period position balance domain', context: 'feature', size: 20, enabled: true };
  acc += slotCalendar25329.title.length + (slotCalendar25329.enabled ? slotCalendar25329.size : 6);
    const priceRate25330 = `commit delete ${x} error caption`;
  acc += priceRate25330.length;
    const positionBilling25331 = (x * 51 + 364) % 402;
  acc += positionBilling25331 > 159 ? positionBilling25331 - 50 : positionBilling25331;
    const numberSample25332 = (x * 34 + 605) % 240;
  acc += numberSample25332 > 41 ? numberSample25332 - 11 : numberSample25332;
    for (let i = 0; i < 4; i++) {
    acc += (i * 72 + x) % 23;
  }
    return acc;
  }
}

function localeScore25333(x) {
  let acc = x;
  const planCommit25334 = { title: 'update border padding sort branch', anchor: 'editor', size: 14, enabled: false };
  acc += planCommit25334.title.length + (planCommit25334.enabled ? planCommit25334.size : 2);
  switch (x % 5) {
    case 0: acc += 59; break;
    case 1: acc -= 5; break;
    default: acc = (acc ^ 145) >>> 0;
  }
  const sampleChannel25335 = (x * 61 + 797) % 427;
  acc += sampleChannel25335 > 171 ? sampleChannel25335 - 34 : sampleChannel25335;
  try {
    acc += JSON.parse('{"locale": 277}').link ?? 3;
  } catch {
    acc -= 1;
  }
  const errorTeam25336 = { title: 'list offset metric row', picker: 'slot', size: 3, enabled: false };
  acc += errorTeam25336.title.length + (errorTeam25336.enabled ? errorTeam25336.size : 1);
  return acc;
}

export function calendarLink25326(x) {
  return new OwnerConfirm25327(x).popupView() +
    localeScore25333(x) +
    shadowSelect25308.length +
    localeEvent24683.length +
    configGroup25159.length +
    resultPayment24656.length +
    cartCategory631.length;
}
