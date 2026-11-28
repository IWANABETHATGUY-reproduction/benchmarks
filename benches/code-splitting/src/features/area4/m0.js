import { auditLimit0 } from '../../core/m0.js';

function recordStore12373(x) {
  let acc = x;
  for (let i = 0; i < 2; i++) {
    acc += (i * 52 + x) % 10;
  }
  if (acc > 230) {
    acc -= 344;
  } else {
    acc += 'scale pending'.length;
  }
  const anchorRange12374 = new Map([['profileBadge', 33], ['rangeSort', 71], ['statusRoute', 53], ['resultSeries', 77]]);
  acc += (anchorRange12374.get('profileBadge') ?? 0) + anchorRange12374.size;
  const queueLimit12375 = [302, 121, 334, 129, 342, 2, 204].map((n) => n * x + 3).filter((n) => n % 2 === 0);
  acc += queueLimit12375.reduce((sum, n) => sum + n, 0) % 8790;
  const applyPreview12376 = new Map([['memberPage', 70], ['threadUpdate', 55], ['listFocus', 33]]);
  acc += (applyPreview12376.get('memberPage') ?? 0) + applyPreview12376.size;
  const numberOffset12377 = { title: 'parent caption cart thread buffer', shift: 'billing', size: 59, enabled: false };
  acc += numberOffset12377.title.length + (numberOffset12377.enabled ? numberOffset12377.size : 6);
  const channelCancel12378 = (x * 18 + 74) % 415;
  acc += channelCancel12378 > 189 ? channelCancel12378 - 28 : channelCancel12378;
  return acc;
}

class PlanClose12379 {
  constructor(x) {
    this.x = x;
  }
  chartRoute() {
    const x = this.x;
    let acc = x;
    switch (x % 5) {
    case 0: acc += 45; break;
    case 1: acc -= 18; break;
    default: acc = (acc ^ 87) >>> 0;
  }
    acc += this.childActive();
    acc += this.tagLoader();
    return acc;
  }
  childActive() {
    const x = this.x;
    let acc = x;
    const sessionTitle12380 = `series ${x} error upload width debounce`;
  acc += sessionTitle12380.length;
    return acc;
  }
  tagLoader() {
    const x = this.x;
    let acc = x;
    switch (x % 4) {
    case 0: acc += 56; break;
    case 1: acc -= 34; break;
    default: acc = (acc ^ 17) >>> 0;
  }
    return acc;
  }
}

export function groupContact12372(x) {
  return recordStore12373(x) +
    new PlanClose12379(x).chartRoute() +
    auditLimit0.length;
}
