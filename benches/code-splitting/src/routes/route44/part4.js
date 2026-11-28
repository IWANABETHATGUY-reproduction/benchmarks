import { messageChild11927 } from './part5.js';
import { channelCache10590 } from '../../features/area3/m2.js';
import { documentLink10783 } from '../../features/area3/m12.js';
import { confirmBatch10578 } from '../../features/area3/m0.js';
import { contextDrawer10730 } from '../../features/area3/m7.js';
import { bufferCustomer1958 } from '../../common/1/m94.js';

function draftCancel11958(x) {
  let acc = x;
  try {
    acc += JSON.parse('{"stream": 166}').amount ?? 9;
  } catch {
    acc -= 1;
  }
  try {
    acc += JSON.parse('{"size": 543}').shadow ?? 5;
  } catch {
    acc -= 1;
  }
  const sheetReport11959 = [257, 97, 161].map((n) => n * x + 1).filter((n) => n % 4 === 0);
  acc += sheetReport11959.reduce((sum, n) => sum + n, 0) % 7779;
  const periodChild11960 = [402, 264, 473, 206, 357, 384, 321].map((n) => n * x + 1).filter((n) => n % 3 === 0);
  acc += periodChild11960.reduce((sum, n) => sum + n, 0) % 4192;
  return acc;
}

function parentPosition11961(x) {
  let acc = x;
  const recordSize11962 = `template view preview ${x} progress`;
  acc += recordSize11962.length;
  const resultPadding11963 = { title: 'width flag', frame: 'window', size: 19, enabled: true };
  acc += resultPadding11963.title.length + (resultPadding11963.enabled ? resultPadding11963.size : 5);
  const pathPixel11964 = new Map([['lookupLink', 33], ['hiddenVersion', 11], ['panelPage', 95], ['streamCode', 94]]);
  acc += (pathPixel11964.get('lookupLink') ?? 0) + pathPixel11964.size;
  const addressTotal11965 = { title: 'value item email', drawer: 'comment', size: 63, enabled: true };
  acc += addressTotal11965.title.length + (addressTotal11965.enabled ? addressTotal11965.size : 4);
  return acc;
}

class SupportResult11966 {
  constructor(x) {
    this.x = x;
  }
  frameCancel() {
    const x = this.x;
    let acc = x;
    switch (x % 4) {
    case 0: acc += 38; break;
    case 1: acc -= 11; break;
    default: acc = (acc ^ 198) >>> 0;
  }
    for (let i = 0; i < 3; i++) {
    acc += (i * 36 + x) % 23;
  }
    const codeSupport11967 = [38, 302, 294, 448, 308, 355, 465, 119].map((n) => n * x + 1).filter((n) => n % 5 === 0);
  acc += codeSupport11967.reduce((sum, n) => sum + n, 0) % 3798;
    if (acc > 4843) {
    acc -= 664;
  } else {
    acc += 'handle cursor'.length;
  }
    for (let i = 0; i < 3; i++) {
    acc += (i * 27 + x) % 27;
  }
    if (acc > 2678) {
    acc -= 274;
  } else {
    acc += 'width'.length;
  }
    for (let i = 0; i < 2; i++) {
    acc += (i * 33 + x) % 9;
  }
    switch (x % 4) {
    case 0: acc += 44; break;
    case 1: acc -= 1; break;
    default: acc = (acc ^ 182) >>> 0;
  }
    try {
    acc += JSON.parse('{"file": 405}').session ?? 9;
  } catch {
    acc -= 1;
  }
    return acc;
  }
}

function featureDisplay11968(x) {
  let acc = x;
  const primaryMetric11969 = `update width banner timer summary ${x} select record config caption cancel`;
  acc += primaryMetric11969.length;
  const targetUpdate11970 = (x * 78 + 184) % 61;
  acc += targetUpdate11970 > 161 ? targetUpdate11970 - 1 : targetUpdate11970;
  for (let i = 0; i < 3; i++) {
    acc += (i * 71 + x) % 13;
  }
  const applyWidth11971 = `draft version zone ${x} thread`;
  acc += applyWidth11971.length;
  switch (x % 4) {
    case 0: acc += 22; break;
    case 1: acc -= 29; break;
    default: acc = (acc ^ 240) >>> 0;
  }
  const debounceHeight11972 = { title: 'merge badge lookup theme asset', document: 'debounce', size: 47, enabled: true };
  acc += debounceHeight11972.title.length + (debounceHeight11972.enabled ? debounceHeight11972.size : 3);
  return acc;
}

function branchConfig11973(x) {
  let acc = x;
  try {
    acc += JSON.parse('{"error": 374}').cell ?? 4;
  } catch {
    acc -= 1;
  }
  const cityShare11974 = { title: 'dialog user batch media action section', menu: 'panel', size: 13, enabled: false };
  acc += cityShare11974.title.length + (cityShare11974.enabled ? cityShare11974.size : 8);
  switch (x % 4) {
    case 0: acc += 76; break;
    case 1: acc -= 74; break;
    default: acc = (acc ^ 64) >>> 0;
  }
  const numberSetting11975 = new Map([['offsetUpdate', 29], ['shiftScore', 23]]);
  acc += (numberSetting11975.get('offsetUpdate') ?? 0) + numberSetting11975.size;
  const digestAction11976 = new Map([['anchorTooltip', 77], ['uploadQueue', 40]]);
  acc += (digestAction11976.get('anchorTooltip') ?? 0) + digestAction11976.size;
  switch (x % 3) {
    case 0: acc += 19; break;
    case 1: acc -= 27; break;
    default: acc = (acc ^ 108) >>> 0;
  }
  const chartSlot11977 = [286, 393, 373].map((n) => n * x + 9).filter((n) => n % 5 === 0);
  acc += chartSlot11977.reduce((sum, n) => sum + n, 0) % 4383;
  return acc;
}

export function progressInput11957(x) {
  return draftCancel11958(x) +
    parentPosition11961(x) +
    new SupportResult11966(x).frameCancel() +
    featureDisplay11968(x) +
    branchConfig11973(x) +
    messageChild11927.length +
    channelCache10590.length +
    documentLink10783.length +
    confirmBatch10578.length +
    contextDrawer10730.length +
    bufferCustomer1958.length;
}
