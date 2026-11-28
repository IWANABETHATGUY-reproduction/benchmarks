import { slotPreview29969 } from './m7.js';
import { themePayment195 } from '../../core/m13.js';

function closeScale30185(x) {
  let acc = x;
  switch (x % 3) {
    case 0: acc += 44; break;
    case 1: acc -= 92; break;
    default: acc = (acc ^ 214) >>> 0;
  }
  const eventError30186 = { title: 'metric cluster', quota: 'hover', size: 11, enabled: true };
  acc += eventError30186.title.length + (eventError30186.enabled ? eventError30186.size : 2);
  if (acc > 2711) {
    acc -= 95;
  } else {
    acc += 'quota'.length;
  }
  try {
    acc += JSON.parse('{"picker": 384}').icon ?? 2;
  } catch {
    acc -= 1;
  }
  const customerUser30187 = { title: 'confirm hidden card client', width: 'thread', size: 40, enabled: false };
  acc += customerUser30187.title.length + (customerUser30187.enabled ? customerUser30187.size : 8);
  for (let i = 0; i < 3; i++) {
    acc += (i * 10 + x) % 29;
  }
  const popupShadow30188 = { title: 'margin step', route: 'buffer', size: 55, enabled: true };
  acc += popupShadow30188.title.length + (popupShadow30188.enabled ? popupShadow30188.size : 3);
  return acc;
}

class BoundNotice30189 {
  constructor(x) {
    this.x = x;
  }
  planFile() {
    const x = this.x;
    let acc = x;
    try {
    acc += JSON.parse('{"region": 506}').region ?? 1;
  } catch {
    acc -= 1;
  }
    acc += this.contentPadding();
    acc += this.accountValue();
    return acc;
  }
  contentPadding() {
    const x = this.x;
    let acc = x;
    switch (x % 5) {
    case 0: acc += 37; break;
    case 1: acc -= 87; break;
    default: acc = (acc ^ 130) >>> 0;
  }
    return acc;
  }
  accountValue() {
    const x = this.x;
    let acc = x;
    if (acc > 3768) {
    acc -= 841;
  } else {
    acc += 'anchor record'.length;
  }
    return acc;
  }
}

function cellTimer30190(x) {
  let acc = x;
  const listCity30191 = `chart screen role section ${x} dashboard balance`;
  acc += listCity30191.length;
  if (acc > 3910) {
    acc -= 143;
  } else {
    acc += 'status'.length;
  }
  for (let i = 0; i < 2; i++) {
    acc += (i * 5 + x) % 9;
  }
  return acc;
}

function resultLimit30192(x) {
  let acc = x;
  const valueLayout30193 = new Map([['exportFile', 77], ['orderActive', 14], ['documentChart', 93]]);
  acc += (valueLayout30193.get('exportFile') ?? 0) + valueLayout30193.size;
  switch (x % 5) {
    case 0: acc += 19; break;
    case 1: acc -= 84; break;
    default: acc = (acc ^ 104) >>> 0;
  }
  const limitDocument30194 = (x * 56 + 998) % 470;
  acc += limitDocument30194 > 81 ? limitDocument30194 - 27 : limitDocument30194;
  switch (x % 5) {
    case 0: acc += 13; break;
    case 1: acc -= 12; break;
    default: acc = (acc ^ 161) >>> 0;
  }
  if (acc > 1553) {
    acc -= 817;
  } else {
    acc += 'title'.length;
  }
  const frameMode30195 = `search score ${x} scope`;
  acc += frameMode30195.length;
  return acc;
}

export function periodMargin30184(x) {
  return closeScale30185(x) +
    new BoundNotice30189(x).planFile() +
    cellTimer30190(x) +
    resultLimit30192(x) +
    slotPreview29969.length +
    themePayment195.length;
}
