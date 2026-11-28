import { map as rxMap, debounceTime as rxDebounceTime, fromEvent as rxFromEvent } from 'rxjs';
import { sessionVersion10581 } from './m1.js';
import { auditLimit0 } from '../../core/m0.js';
import { domainCustomer819 } from '../../common/0/m15.js';

function contentSetting10775(x) {
  let acc = x;
  const themeFormat10776 = [252, 171, 29, 252, 130, 406, 352, 487].map((n) => n * x + 7).filter((n) => n % 2 === 0);
  acc += themeFormat10776.reduce((sum, n) => sum + n, 0) % 304;
  const messageTrack10777 = (x * 86 + 970) % 203;
  acc += messageTrack10777 > 79 ? messageTrack10777 - 29 : messageTrack10777;
  const dataEvent10778 = `display ${x} apply zone`;
  acc += dataEvent10778.length;
  switch (x % 3) {
    case 0: acc += 67; break;
    case 1: acc -= 17; break;
    default: acc = (acc ^ 226) >>> 0;
  }
  return acc;
}

function boundStream10779(x) {
  let acc = x;
  for (let i = 0; i < 4; i++) {
    acc += (i * 47 + x) % 30;
  }
  const streamTrack10780 = { title: 'editor toggle asset asset', tag: 'quota', size: 57, enabled: false };
  acc += streamTrack10780.title.length + (streamTrack10780.enabled ? streamTrack10780.size : 6);
  for (let i = 0; i < 2; i++) {
    acc += (i * 55 + x) % 21;
  }
  for (let i = 0; i < 2; i++) {
    acc += (i * 59 + x) % 21;
  }
  const mediaTable10781 = { title: 'draft edge template track', locale: 'report', size: 14, enabled: true };
  acc += mediaTable10781.title.length + (mediaTable10781.enabled ? mediaTable10781.size : 8);
  return acc;
}

function orderStep10782(x) {
  let acc = x;
  try {
    acc += JSON.parse('{"active": 545}').path ?? 7;
  } catch {
    acc -= 1;
  }
  if (acc > 240) {
    acc -= 814;
  } else {
    acc += 'footer picker cursor'.length;
  }
  return acc;
}

export function cursorAction10774(x) {
  return contentSetting10775(x) +
    boundStream10779(x) +
    orderStep10782(x) +
    rxMap.length +
    rxDebounceTime.length +
    rxFromEvent.length +
    sessionVersion10581.length +
    auditLimit0.length +
    domainCustomer819.length;
}
