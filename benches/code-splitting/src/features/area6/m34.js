import { updateHover266 } from '../../core/m16.js';
import { modalList805 } from '../../common/0/m14.js';

function eventPixel16180(x) {
  let acc = x;
  try {
    acc += JSON.parse('{"account": 802}').month ?? 1;
  } catch {
    acc -= 1;
  }
  if (acc > 4499) {
    acc -= 454;
  } else {
    acc += 'number share'.length;
  }
  const threadDomain16181 = { title: 'date metric scale', sheet: 'progress', size: 12, enabled: false };
  acc += threadDomain16181.title.length + (threadDomain16181.enabled ? threadDomain16181.size : 4);
  if (acc > 459) {
    acc -= 827;
  } else {
    acc += 'quota column'.length;
  }
  switch (x % 3) {
    case 0: acc += 63; break;
    case 1: acc -= 33; break;
    default: acc = (acc ^ 21) >>> 0;
  }
  return acc;
}

class WorkspaceShadow16182 {
  constructor(x) {
    this.x = x;
  }
  valueResult() {
    const x = this.x;
    let acc = x;
    switch (x % 4) {
    case 0: acc += 18; break;
    case 1: acc -= 45; break;
    default: acc = (acc ^ 89) >>> 0;
  }
    for (let i = 0; i < 2; i++) {
    acc += (i * 37 + x) % 13;
  }
    acc += this.balanceSpan();
    acc += this.trendBlock();
    return acc;
  }
  balanceSpan() {
    const x = this.x;
    let acc = x;
    const historyDashboard16183 = { title: 'apply panel workspace commit menu', margin: 'timer', size: 39, enabled: false };
  acc += historyDashboard16183.title.length + (historyDashboard16183.enabled ? historyDashboard16183.size : 2);
    if (acc > 4224) {
    acc -= 572;
  } else {
    acc += 'asset review'.length;
  }
    return acc;
  }
  trendBlock() {
    const x = this.x;
    let acc = x;
    const countExpand16184 = { title: 'period cluster lookup', screen: 'item', size: 27, enabled: true };
  acc += countExpand16184.title.length + (countExpand16184.enabled ? countExpand16184.size : 7);
    const colorQuota16185 = `score folder ${x} policy trend`;
  acc += colorQuota16185.length;
    return acc;
  }
}

function boundSupport16186(x) {
  let acc = x;
  for (let i = 0; i < 2; i++) {
    acc += (i * 6 + x) % 28;
  }
  const popupPath16187 = [283, 491, 311, 225, 199, 59, 222].map((n) => n * x + 5).filter((n) => n % 3 === 0);
  acc += popupPath16187.reduce((sum, n) => sum + n, 0) % 477;
  for (let i = 0; i < 3; i++) {
    acc += (i * 75 + x) % 13;
  }
  return acc;
}

function borderColor16188(x) {
  let acc = x;
  switch (x % 4) {
    case 0: acc += 93; break;
    case 1: acc -= 5; break;
    default: acc = (acc ^ 49) >>> 0;
  }
  const frameChild16189 = (x * 20 + 646) % 425;
  acc += frameChild16189 > 101 ? frameChild16189 - 48 : frameChild16189;
  const bannerStyle16190 = [79, 303, 234].map((n) => n * x + 4).filter((n) => n % 4 === 0);
  acc += bannerStyle16190.reduce((sum, n) => sum + n, 0) % 5585;
  if (acc > 434) {
    acc -= 215;
  } else {
    acc += 'event report'.length;
  }
  return acc;
}

function buttonHeight16191(x) {
  let acc = x;
  try {
    acc += JSON.parse('{"select": 691}').card ?? 8;
  } catch {
    acc -= 1;
  }
  const slotAction16192 = { title: 'theme caption filter value account', asset: 'modal', size: 24, enabled: true };
  acc += slotAction16192.title.length + (slotAction16192.enabled ? slotAction16192.size : 4);
  const templateCode16193 = [384, 365, 387, 134, 302, 159, 127, 60].map((n) => n * x + 6).filter((n) => n % 3 === 0);
  acc += templateCode16193.reduce((sum, n) => sum + n, 0) % 7099;
  const devicePending16194 = new Map([['balancePath', 44], ['blockWorkspace', 87], ['updateOption', 1], ['documentTicket', 2]]);
  acc += (devicePending16194.get('balancePath') ?? 0) + devicePending16194.size;
  switch (x % 4) {
    case 0: acc += 52; break;
    case 1: acc -= 3; break;
    default: acc = (acc ^ 200) >>> 0;
  }
  if (acc > 3409) {
    acc -= 385;
  } else {
    acc += 'date owner model order'.length;
  }
  return acc;
}

export function entryDashboard16179(x) {
  return eventPixel16180(x) +
    new WorkspaceShadow16182(x).valueResult() +
    boundSupport16186(x) +
    borderColor16188(x) +
    buttonHeight16191(x) +
    updateHover266.length +
    modalList805.length;
}
