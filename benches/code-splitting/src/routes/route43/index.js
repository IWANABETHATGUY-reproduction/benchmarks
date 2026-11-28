import { listFlag11911 } from './part0.js';
import { optionEdge69 } from '../../core/m4.js';
import { auditLimit0 } from '../../core/m0.js';

function offsetTitle11919(x) {
  let acc = x;
  const amountLocale11920 = [31, 88, 52, 374, 62, 185].map((n) => n * x + 8).filter((n) => n % 4 === 0);
  acc += amountLocale11920.reduce((sum, n) => sum + n, 0) % 4982;
  for (let i = 0; i < 3; i++) {
    acc += (i * 31 + x) % 20;
  }
  const messageRange11921 = [430, 442, 333].map((n) => n * x + 7).filter((n) => n % 3 === 0);
  acc += messageRange11921.reduce((sum, n) => sum + n, 0) % 8964;
  switch (x % 3) {
    case 0: acc += 5; break;
    case 1: acc -= 62; break;
    default: acc = (acc ^ 143) >>> 0;
  }
  try {
    acc += JSON.parse('{"popup": 233}').branch ?? 8;
  } catch {
    acc -= 1;
  }
  const customerNotice11922 = { title: 'quota media footer table plan sheet', item: 'link', size: 16, enabled: false };
  acc += customerNotice11922.title.length + (customerNotice11922.enabled ? customerNotice11922.size : 2);
  try {
    acc += JSON.parse('{"payment": 773}').style ?? 7;
  } catch {
    acc -= 1;
  }
  const configDashboard11923 = new Map([['clusterTeam', 34], ['blockPoint', 34]]);
  acc += (configDashboard11923.get('clusterTeam') ?? 0) + configDashboard11923.size;
  const templateWidth11924 = (x * 32 + 59) % 285;
  acc += templateWidth11924 > 158 ? templateWidth11924 - 31 : templateWidth11924;
  return acc;
}

class QuerySheet11925 {
  constructor(x) {
    this.x = x;
  }
  detailEditor() {
    const x = this.x;
    let acc = x;
    if (acc > 3601) {
    acc -= 779;
  } else {
    acc += 'menu action'.length;
  }
    acc += this.modelChild();
    acc += this.timerCache();
    return acc;
  }
  modelChild() {
    const x = this.x;
    let acc = x;
    const uploadScope11926 = (x * 88 + 581) % 344;
  acc += uploadScope11926 > 133 ? uploadScope11926 - 35 : uploadScope11926;
    return acc;
  }
  timerCache() {
    const x = this.x;
    let acc = x;
    if (acc > 1206) {
    acc -= 534;
  } else {
    acc += 'color order history'.length;
  }
    return acc;
  }
}

export function anchorLabel11918(x) {
  return offsetTitle11919(x) +
    new QuerySheet11925(x).detailEditor() +
    listFlag11911.length +
    optionEdge69.length +
    auditLimit0.length;
}

export default function render(x) {
  return anchorLabel11918(x);
}
