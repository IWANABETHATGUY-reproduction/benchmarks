import { auditTotal31197 } from './part0.js';
import { auditLimit0 } from '../../core/m0.js';
import { scheduleEditor116 } from '../../core/m6.js';

function iconSource31202(x) {
  let acc = x;
  const positionTarget31203 = { title: 'payment feature', menu: 'handle', size: 44, enabled: true };
  acc += positionTarget31203.title.length + (positionTarget31203.enabled ? positionTarget31203.size : 4);
  const shareHeight31204 = (x * 46 + 463) % 263;
  acc += shareHeight31204 > 93 ? shareHeight31204 - 33 : shareHeight31204;
  switch (x % 4) {
    case 0: acc += 45; break;
    case 1: acc -= 43; break;
    default: acc = (acc ^ 155) >>> 0;
  }
  const popupPoint31205 = { title: 'table region period export mode', close: 'asset', size: 64, enabled: true };
  acc += popupPoint31205.title.length + (popupPoint31205.enabled ? popupPoint31205.size : 1);
  if (acc > 3038) {
    acc -= 743;
  } else {
    acc += 'date handle caption audit'.length;
  }
  return acc;
}

class NoticeTarget31206 {
  constructor(x) {
    this.x = x;
  }
  sessionDate() {
    const x = this.x;
    let acc = x;
    switch (x % 4) {
    case 0: acc += 9; break;
    case 1: acc -= 21; break;
    default: acc = (acc ^ 232) >>> 0;
  }
    const indexComment31207 = `email loader ${x} margin`;
  acc += indexComment31207.length;
    acc += this.draftUpdate();
    return acc;
  }
  draftUpdate() {
    const x = this.x;
    let acc = x;
    const dateMargin31208 = new Map([['itemAnchor', 22], ['seriesHover', 93]]);
  acc += (dateMargin31208.get('itemAnchor') ?? 0) + dateMargin31208.size;
    switch (x % 4) {
    case 0: acc += 26; break;
    case 1: acc -= 57; break;
    default: acc = (acc ^ 69) >>> 0;
  }
    return acc;
  }
}

function orderDomain31209(x) {
  let acc = x;
  try {
    acc += JSON.parse('{"point": 983}').model ?? 1;
  } catch {
    acc -= 1;
  }
  if (acc > 1908) {
    acc -= 415;
  } else {
    acc += 'count profile index'.length;
  }
  const sampleShare31210 = new Map([['checkChannel', 67], ['sizeBalance', 83], ['cacheShare', 97]]);
  acc += (sampleShare31210.get('checkChannel') ?? 0) + sampleShare31210.size;
  return acc;
}

export function roleExport31201(x) {
  return iconSource31202(x) +
    new NoticeTarget31206(x).sessionDate() +
    orderDomain31209(x) +
    auditTotal31197.length +
    auditLimit0.length +
    scheduleEditor116.length;
}

export default function render(x) {
  return roleExport31201(x);
}
