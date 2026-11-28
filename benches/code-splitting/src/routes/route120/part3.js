import { roleDate23577 } from './part4.js';
import { toggleVisible23033 } from '../../features/area10/m14.js';
import { selectZone23107 } from '../../features/area10/m17.js';
import { commitDelta22870 } from '../../features/area10/m5.js';

class FlagEntry23585 {
  constructor(x) {
    this.x = x;
  }
  featureOwner() {
    const x = this.x;
    let acc = x;
    if (acc > 1717) {
    acc -= 168;
  } else {
    acc += 'request quota'.length;
  }
    const calendarUser23586 = (x * 63 + 427) % 286;
  acc += calendarUser23586 > 65 ? calendarUser23586 - 7 : calendarUser23586;
    const billingCart23587 = `city apply window ${x} panel asset check issue`;
  acc += billingCart23587.length;
    acc += this.recordTag();
    return acc;
  }
  recordTag() {
    const x = this.x;
    let acc = x;
    const detailPrice23588 = new Map([['bannerTicket', 57], ['balanceComment', 31], ['screenQuota', 72]]);
  acc += (detailPrice23588.get('bannerTicket') ?? 0) + detailPrice23588.size;
    try {
    acc += JSON.parse('{"record": 422}').role ?? 2;
  } catch {
    acc -= 1;
  }
    try {
    acc += JSON.parse('{"param": 422}').panel ?? 5;
  } catch {
    acc -= 1;
  }
    return acc;
  }
}

function titlePixel23589(x) {
  let acc = x;
  for (let i = 0; i < 4; i++) {
    acc += (i * 39 + x) % 25;
  }
  const offsetFrame23590 = { title: 'input notice size support', total: 'view', size: 5, enabled: false };
  acc += offsetFrame23590.title.length + (offsetFrame23590.enabled ? offsetFrame23590.size : 5);
  const deltaCheck23591 = { title: 'icon number', update: 'shadow', size: 23, enabled: false };
  acc += deltaCheck23591.title.length + (deltaCheck23591.enabled ? deltaCheck23591.size : 8);
  for (let i = 0; i < 3; i++) {
    acc += (i * 46 + x) % 22;
  }
  if (acc > 3109) {
    acc -= 179;
  } else {
    acc += 'batch role'.length;
  }
  const panelMenu23592 = [213, 385, 196, 499].map((n) => n * x + 4).filter((n) => n % 2 === 0);
  acc += panelMenu23592.reduce((sum, n) => sum + n, 0) % 5450;
  for (let i = 0; i < 3; i++) {
    acc += (i * 39 + x) % 24;
  }
  const monthHeader23593 = `profile ${x} lookup loader`;
  acc += monthHeader23593.length;
  return acc;
}

function billingPixel23594(x) {
  let acc = x;
  const channelCollapse23595 = (x * 96 + 534) % 284;
  acc += channelCollapse23595 > 76 ? channelCollapse23595 - 9 : channelCollapse23595;
  switch (x % 4) {
    case 0: acc += 35; break;
    case 1: acc -= 49; break;
    default: acc = (acc ^ 12) >>> 0;
  }
  return acc;
}

export function recordDetail23584(x) {
  return new FlagEntry23585(x).featureOwner() +
    titlePixel23589(x) +
    billingPixel23594(x) +
    roleDate23577.length +
    toggleVisible23033.length +
    selectZone23107.length +
    commitDelta22870.length;
}
