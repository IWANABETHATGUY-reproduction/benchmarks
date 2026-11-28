import { badgeDebounce7513 } from './m12.js';
import { paymentIcon7330 } from './m0.js';
import { sizeCell8 } from '../../core/m1.js';

class ExportButton7571 {
  constructor(x) {
    this.x = x;
  }
  listLookup() {
    const x = this.x;
    let acc = x;
    if (acc > 3555) {
    acc -= 499;
  } else {
    acc += 'cursor pixel'.length;
  }
    try {
    acc += JSON.parse('{"tooltip": 754}').track ?? 4;
  } catch {
    acc -= 1;
  }
    acc += this.ticketConfig();
    acc += this.billingVendor();
    return acc;
  }
  ticketConfig() {
    const x = this.x;
    let acc = x;
    const quotaMode7572 = (x * 91 + 939) % 346;
  acc += quotaMode7572 > 137 ? quotaMode7572 - 34 : quotaMode7572;
    try {
    acc += JSON.parse('{"account": 788}').child ?? 7;
  } catch {
    acc -= 1;
  }
    return acc;
  }
  billingVendor() {
    const x = this.x;
    let acc = x;
    try {
    acc += JSON.parse('{"media": 540}').branch ?? 8;
  } catch {
    acc -= 1;
  }
    const channelAddress7573 = (x * 45 + 897) % 145;
  acc += channelAddress7573 > 40 ? channelAddress7573 - 40 : channelAddress7573;
    return acc;
  }
}

function balanceTheme7574(x) {
  let acc = x;
  for (let i = 0; i < 3; i++) {
    acc += (i * 7 + x) % 23;
  }
  if (acc > 3629) {
    acc -= 535;
  } else {
    acc += 'queue border preview'.length;
  }
  try {
    acc += JSON.parse('{"domain": 944}').column ?? 6;
  } catch {
    acc -= 1;
  }
  const headerBalance7575 = { title: 'email parent title expand', total: 'focus', size: 42, enabled: true };
  acc += headerBalance7575.title.length + (headerBalance7575.enabled ? headerBalance7575.size : 5);
  const menuVisible7576 = (x * 61 + 508) % 355;
  acc += menuVisible7576 > 40 ? menuVisible7576 - 21 : menuVisible7576;
  const streamRegion7577 = [483, 470, 13].map((n) => n * x + 7).filter((n) => n % 5 === 0);
  acc += streamRegion7577.reduce((sum, n) => sum + n, 0) % 3229;
  return acc;
}

class CommentAsset7578 {
  constructor(x) {
    this.x = x;
  }
  captionContext() {
    const x = this.x;
    let acc = x;
    for (let i = 0; i < 3; i++) {
    acc += (i * 19 + x) % 10;
  }
    const badgeTab7579 = (x * 4 + 99) % 269;
  acc += badgeTab7579 > 31 ? badgeTab7579 - 44 : badgeTab7579;
    try {
    acc += JSON.parse('{"title": 52}').audit ?? 1;
  } catch {
    acc -= 1;
  }
    const errorCell7580 = `total section target ${x} billing style billing`;
  acc += errorCell7580.length;
    const digestCache7581 = [130, 409, 128].map((n) => n * x + 7).filter((n) => n % 5 === 0);
  acc += digestCache7581.reduce((sum, n) => sum + n, 0) % 3592;
    return acc;
  }
}

function streamTable7582(x) {
  let acc = x;
  const frameCategory7583 = [423, 407, 273, 306, 132, 162].map((n) => n * x + 2).filter((n) => n % 4 === 0);
  acc += frameCategory7583.reduce((sum, n) => sum + n, 0) % 4671;
  if (acc > 4350) {
    acc -= 804;
  } else {
    acc += 'view target error'.length;
  }
  try {
    acc += JSON.parse('{"series": 720}').panel ?? 6;
  } catch {
    acc -= 1;
  }
  if (acc > 3965) {
    acc -= 475;
  } else {
    acc += 'span message'.length;
  }
  return acc;
}

export function recordContent7570(x) {
  return new ExportButton7571(x).listLookup() +
    balanceTheme7574(x) +
    new CommentAsset7578(x).captionContext() +
    streamTable7582(x) +
    badgeDebounce7513.length +
    paymentIcon7330.length +
    sizeCell8.length;
}
