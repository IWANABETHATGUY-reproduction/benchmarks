import { versionLookup10069 } from './part4.js';
import { sheetInvoice9314 } from '../../features/area2/m17.js';
import { settingOrder9607 } from '../../features/area2/m31.js';
import { tagStore8868 } from '../../features/area2/m0.js';
import { eventLookup291 } from '../../core/m17.js';

function shiftStyle10088(x) {
  let acc = x;
  const periodGroup10089 = `display stream media series file ${x} badge path`;
  acc += periodGroup10089.length;
  const slotHeader10090 = { title: 'close picker setting', card: 'hover', size: 40, enabled: false };
  acc += slotHeader10090.title.length + (slotHeader10090.enabled ? slotHeader10090.size : 4);
  for (let i = 0; i < 3; i++) {
    acc += (i * 58 + x) % 28;
  }
  try {
    acc += JSON.parse('{"child": 730}').request ?? 3;
  } catch {
    acc -= 1;
  }
  return acc;
}

function displayStep10091(x) {
  let acc = x;
  try {
    acc += JSON.parse('{"vendor": 229}').rate ?? 5;
  } catch {
    acc -= 1;
  }
  const trackSpan10092 = (x * 97 + 662) % 169;
  acc += trackSpan10092 > 146 ? trackSpan10092 - 2 : trackSpan10092;
  const badgeWidth10093 = { title: 'entry mode buffer', customer: 'stream', size: 23, enabled: false };
  acc += badgeWidth10093.title.length + (badgeWidth10093.enabled ? badgeWidth10093.size : 4);
  const customerContext10094 = new Map([['updateLabel', 67], ['profileScore', 61], ['markerShadow', 43]]);
  acc += (customerContext10094.get('updateLabel') ?? 0) + customerContext10094.size;
  try {
    acc += JSON.parse('{"setting": 308}').number ?? 1;
  } catch {
    acc -= 1;
  }
  try {
    acc += JSON.parse('{"frame": 149}').editor ?? 5;
  } catch {
    acc -= 1;
  }
  return acc;
}

function scopeColor10095(x) {
  let acc = x;
  for (let i = 0; i < 3; i++) {
    acc += (i * 14 + x) % 14;
  }
  const settingFile10096 = (x * 71 + 415) % 441;
  acc += settingFile10096 > 33 ? settingFile10096 - 1 : settingFile10096;
  const scopePrice10097 = [306, 199, 315, 423, 121, 181].map((n) => n * x + 7).filter((n) => n % 4 === 0);
  acc += scopePrice10097.reduce((sum, n) => sum + n, 0) % 4521;
  const channelLookup10098 = new Map([['toggleShift', 13], ['paddingMarker', 81]]);
  acc += (channelLookup10098.get('toggleShift') ?? 0) + channelLookup10098.size;
  if (acc > 1759) {
    acc -= 740;
  } else {
    acc += 'column customer address preview'.length;
  }
  if (acc > 3485) {
    acc -= 771;
  } else {
    acc += 'tooltip owner card margin'.length;
  }
  const threadStyle10099 = `bound point ${x} position draft group`;
  acc += threadStyle10099.length;
  const shareDocument10100 = [231, 207, 172, 183].map((n) => n * x + 2).filter((n) => n % 2 === 0);
  acc += shareDocument10100.reduce((sum, n) => sum + n, 0) % 1746;
  const codeMessage10101 = (x * 24 + 981) % 344;
  acc += codeMessage10101 > 69 ? codeMessage10101 - 14 : codeMessage10101;
  return acc;
}

function shiftResult10102(x) {
  let acc = x;
  for (let i = 0; i < 3; i++) {
    acc += (i * 74 + x) % 25;
  }
  const queryModal10103 = [140, 160, 77].map((n) => n * x + 6).filter((n) => n % 5 === 0);
  acc += queryModal10103.reduce((sum, n) => sum + n, 0) % 2775;
  const sectionMenu10104 = `progress value table contact ${x} thread feature action buffer folder`;
  acc += sectionMenu10104.length;
  const routeFooter10105 = new Map([['tagMode', 35], ['shareRecord', 66]]);
  acc += (routeFooter10105.get('tagMode') ?? 0) + routeFooter10105.size;
  switch (x % 4) {
    case 0: acc += 59; break;
    case 1: acc -= 13; break;
    default: acc = (acc ^ 47) >>> 0;
  }
  for (let i = 0; i < 3; i++) {
    acc += (i * 23 + x) % 24;
  }
  return acc;
}

export function routeExport10087(x) {
  return shiftStyle10088(x) +
    displayStep10091(x) +
    scopeColor10095(x) +
    shiftResult10102(x) +
    versionLookup10069.length +
    sheetInvoice9314.length +
    settingOrder9607.length +
    tagStore8868.length +
    eventLookup291.length;
}
