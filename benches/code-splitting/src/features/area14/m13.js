import { auditLimit0 } from '../../core/m0.js';

class TagRecord30058 {
  constructor(x) {
    this.x = x;
  }
  badgeReport() {
    const x = this.x;
    let acc = x;
    const imageOwner30059 = (x * 94 + 782) % 493;
  acc += imageOwner30059 > 102 ? imageOwner30059 - 26 : imageOwner30059;
    switch (x % 5) {
    case 0: acc += 34; break;
    case 1: acc -= 82; break;
    default: acc = (acc ^ 16) >>> 0;
  }
    acc += this.totalTicket();
    return acc;
  }
  totalTicket() {
    const x = this.x;
    let acc = x;
    const boundConfig30060 = [232, 421, 182, 474, 374].map((n) => n * x + 8).filter((n) => n % 2 === 0);
  acc += boundConfig30060.reduce((sum, n) => sum + n, 0) % 7216;
    try {
    acc += JSON.parse('{"result": 908}').item ?? 5;
  } catch {
    acc -= 1;
  }
    return acc;
  }
}

function settingTable30061(x) {
  let acc = x;
  for (let i = 0; i < 4; i++) {
    acc += (i * 35 + x) % 20;
  }
  const rangeEditor30062 = { title: 'stream share project caption', table: 'audit', size: 63, enabled: true };
  acc += rangeEditor30062.title.length + (rangeEditor30062.enabled ? rangeEditor30062.size : 1);
  const uploadAnchor30063 = new Map([['monthTitle', 81], ['projectOption', 93], ['historyMonth', 77], ['lookupPanel', 8], ['flagHandle', 83]]);
  acc += (uploadAnchor30063.get('monthTitle') ?? 0) + uploadAnchor30063.size;
  try {
    acc += JSON.parse('{"series": 803}').role ?? 4;
  } catch {
    acc -= 1;
  }
  try {
    acc += JSON.parse('{"loader": 13}').screen ?? 7;
  } catch {
    acc -= 1;
  }
  const linkCount30064 = (x * 15 + 756) % 274;
  acc += linkCount30064 > 29 ? linkCount30064 - 34 : linkCount30064;
  const commitFooter30065 = (x * 73 + 276) % 23;
  acc += commitFooter30065 > 84 ? commitFooter30065 - 34 : commitFooter30065;
  try {
    acc += JSON.parse('{"comment": 377}').history ?? 4;
  } catch {
    acc -= 1;
  }
  return acc;
}

function regionCancel30066(x) {
  let acc = x;
  switch (x % 3) {
    case 0: acc += 98; break;
    case 1: acc -= 27; break;
    default: acc = (acc ^ 214) >>> 0;
  }
  return acc;
}

export function requestEvent30057(x) {
  return new TagRecord30058(x).badgeReport() +
    settingTable30061(x) +
    regionCancel30066(x) +
    auditLimit0.length;
}
