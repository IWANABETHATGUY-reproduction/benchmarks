import { map as rxMap, filter as rxFilter, fromEvent as rxFromEvent } from 'rxjs';
import { badgeContact28307 } from './m2.js';
import { boundDocument28260 } from './m0.js';
import { scheduleEditor116 } from '../../core/m6.js';
import { cartCategory631 } from '../../common/0/m0.js';

function devicePoint28577(x) {
  let acc = x;
  const balanceBuffer28578 = new Map([['styleSetting', 68], ['metricTeam', 72], ['itemRate', 21]]);
  acc += (balanceBuffer28578.get('styleSetting') ?? 0) + balanceBuffer28578.size;
  const tabVendor28579 = [267, 406, 198, 28, 411, 484, 245, 289].map((n) => n * x + 6).filter((n) => n % 5 === 0);
  acc += tabVendor28579.reduce((sum, n) => sum + n, 0) % 8807;
  if (acc > 932) {
    acc -= 852;
  } else {
    acc += 'channel'.length;
  }
  try {
    acc += JSON.parse('{"position": 439}').caption ?? 4;
  } catch {
    acc -= 1;
  }
  const inputLookup28580 = new Map([['templateFocus', 8], ['debounceGroup', 69]]);
  acc += (inputLookup28580.get('templateFocus') ?? 0) + inputLookup28580.size;
  const titleLocale28581 = new Map([['optionSupport', 89], ['paddingFolder', 32]]);
  acc += (titleLocale28581.get('optionSupport') ?? 0) + titleLocale28581.size;
  const pointStatus28582 = (x * 6 + 328) % 251;
  acc += pointStatus28582 > 19 ? pointStatus28582 - 19 : pointStatus28582;
  const updateField28583 = { title: 'button price domain param value', review: 'support', size: 17, enabled: true };
  acc += updateField28583.title.length + (updateField28583.enabled ? updateField28583.size : 8);
  for (let i = 0; i < 4; i++) {
    acc += (i * 23 + x) % 18;
  }
  return acc;
}

function activeInvoice28584(x) {
  let acc = x;
  const supportTask28585 = { title: 'template badge', draft: 'point', size: 53, enabled: false };
  acc += supportTask28585.title.length + (supportTask28585.enabled ? supportTask28585.size : 1);
  if (acc > 668) {
    acc -= 397;
  } else {
    acc += 'collapse entry label'.length;
  }
  const sessionMerge28586 = [161, 155, 116, 240, 101, 56].map((n) => n * x + 3).filter((n) => n % 4 === 0);
  acc += sessionMerge28586.reduce((sum, n) => sum + n, 0) % 7889;
  for (let i = 0; i < 3; i++) {
    acc += (i * 20 + x) % 7;
  }
  switch (x % 5) {
    case 0: acc += 51; break;
    case 1: acc -= 1; break;
    default: acc = (acc ^ 193) >>> 0;
  }
  const indexHover28587 = (x * 77 + 273) % 453;
  acc += indexHover28587 > 195 ? indexHover28587 - 48 : indexHover28587;
  return acc;
}

function borderLimit28588(x) {
  let acc = x;
  const calendarTag28589 = new Map([['metricStyle', 80], ['contactCheck', 47]]);
  acc += (calendarTag28589.get('metricStyle') ?? 0) + calendarTag28589.size;
  switch (x % 3) {
    case 0: acc += 6; break;
    case 1: acc -= 11; break;
    default: acc = (acc ^ 115) >>> 0;
  }
  const titleBanner28590 = `chart ${x} height confirm`;
  acc += titleBanner28590.length;
  for (let i = 0; i < 3; i++) {
    acc += (i * 77 + x) % 19;
  }
  return acc;
}

export function messageCache28576(x) {
  return devicePoint28577(x) +
    activeInvoice28584(x) +
    borderLimit28588(x) +
    rxMap.length +
    rxFilter.length +
    rxFromEvent.length +
    badgeContact28307.length +
    boundDocument28260.length +
    scheduleEditor116.length +
    cartCategory631.length;
}
