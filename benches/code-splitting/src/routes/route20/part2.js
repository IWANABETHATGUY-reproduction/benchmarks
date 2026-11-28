import { ratePicker8616 } from './part3.js';
import { paddingLabel7601 } from '../../features/area1/m17.js';
import { badgeClose7448 } from '../../features/area1/m9.js';
import { paymentIcon7330 } from '../../features/area1/m0.js';
import { groupCancel7384 } from '../../features/area1/m5.js';
import { scaleDocument981 } from '../../common/0/m26.js';

function optionBuffer8640(x) {
  let acc = x;
  const domainCancel8641 = `client apply dialog title card ${x} size query delete`;
  acc += domainCancel8641.length;
  const totalParam8642 = `session primary title rule stream ${x} buffer menu`;
  acc += totalParam8642.length;
  const deviceExport8643 = `branch policy field error ${x} filter`;
  acc += deviceExport8643.length;
  const modeStatus8644 = [263, 232, 252].map((n) => n * x + 6).filter((n) => n % 2 === 0);
  acc += modeStatus8644.reduce((sum, n) => sum + n, 0) % 179;
  switch (x % 5) {
    case 0: acc += 63; break;
    case 1: acc -= 97; break;
    default: acc = (acc ^ 248) >>> 0;
  }
  const ticketRoute8645 = (x * 14 + 914) % 459;
  acc += ticketRoute8645 > 97 ? ticketRoute8645 - 30 : ticketRoute8645;
  return acc;
}

function zoneStep8646(x) {
  let acc = x;
  try {
    acc += JSON.parse('{"summary": 739}').category ?? 4;
  } catch {
    acc -= 1;
  }
  return acc;
}

export function featureTemplate8639(x) {
  return optionBuffer8640(x) +
    zoneStep8646(x) +
    ratePicker8616.length +
    paddingLabel7601.length +
    badgeClose7448.length +
    paymentIcon7330.length +
    groupCancel7384.length +
    scaleDocument981.length;
}
