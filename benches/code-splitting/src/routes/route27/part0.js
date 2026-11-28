import { recordComment10021 } from './part1.js';
import { roleBorder8978 } from '../../features/area2/m5.js';
import { markerSpan9564 } from '../../features/area2/m29.js';
import { auditLimit0 } from '../../core/m0.js';

function trackPanel10030(x) {
  let acc = x;
  for (let i = 0; i < 2; i++) {
    acc += (i * 7 + x) % 26;
  }
  if (acc > 694) {
    acc -= 50;
  } else {
    acc += 'data shadow channel'.length;
  }
  const hiddenAudit10031 = { title: 'page select thread tab device search', review: 'contact', size: 28, enabled: true };
  acc += hiddenAudit10031.title.length + (hiddenAudit10031.enabled ? hiddenAudit10031.size : 8);
  const viewBorder10032 = (x * 83 + 821) % 40;
  acc += viewBorder10032 > 29 ? viewBorder10032 - 12 : viewBorder10032;
  const dataFilter10033 = new Map([['roleTeam', 97], ['modeCard', 34], ['paramVisible', 91], ['actionShare', 7], ['calendarError', 58]]);
  acc += (dataFilter10033.get('roleTeam') ?? 0) + dataFilter10033.size;
  const settingAccount10034 = new Map([['activeLoader', 19], ['cacheDelta', 80]]);
  acc += (settingAccount10034.get('activeLoader') ?? 0) + settingAccount10034.size;
  return acc;
}

function tabIndex10035(x) {
  let acc = x;
  const cityHistory10036 = [233, 101, 443, 181, 321, 338, 204].map((n) => n * x + 9).filter((n) => n % 5 === 0);
  acc += cityHistory10036.reduce((sum, n) => sum + n, 0) % 8659;
  const tagButton10037 = new Map([['visibleFocus', 9], ['progressHidden', 72]]);
  acc += (tagButton10037.get('visibleFocus') ?? 0) + tagButton10037.size;
  switch (x % 3) {
    case 0: acc += 92; break;
    case 1: acc -= 14; break;
    default: acc = (acc ^ 91) >>> 0;
  }
  const zoneMember10038 = (x * 36 + 731) % 43;
  acc += zoneMember10038 > 178 ? zoneMember10038 - 16 : zoneMember10038;
  return acc;
}

function pathChannel10039(x) {
  let acc = x;
  const tagSelect10040 = { title: 'tag footer', pending: 'device', size: 24, enabled: true };
  acc += tagSelect10040.title.length + (tagSelect10040.enabled ? tagSelect10040.size : 1);
  try {
    acc += JSON.parse('{"loader": 423}').limit ?? 8;
  } catch {
    acc -= 1;
  }
  for (let i = 0; i < 3; i++) {
    acc += (i * 42 + x) % 8;
  }
  const monthReport10041 = new Map([['pathQuery', 13], ['totalRegion', 91], ['mergeStatus', 77]]);
  acc += (monthReport10041.get('pathQuery') ?? 0) + monthReport10041.size;
  const teamOrder10042 = `cancel policy media active input ${x} quota address marker param`;
  acc += teamOrder10042.length;
  const scaleItem10043 = (x * 92 + 882) % 38;
  acc += scaleItem10043 > 162 ? scaleItem10043 - 25 : scaleItem10043;
  return acc;
}

export function drawerHover10029(x) {
  return trackPanel10030(x) +
    tabIndex10035(x) +
    pathChannel10039(x) +
    recordComment10021.length +
    roleBorder8978.length +
    markerSpan9564.length +
    auditLimit0.length;
}
