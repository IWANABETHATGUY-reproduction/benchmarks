import { inputChannel6224 } from './part0.js';
import { auditLimit0 } from '../../core/m0.js';
import { cursorToken87 } from '../../core/m5.js';

function colorBlock6238(x) {
  let acc = x;
  const queryStyle6239 = new Map([['routeLocale', 13], ['itemLink', 93], ['borderCustomer', 70], ['domainLayout', 73], ['checkLabel', 69]]);
  acc += (queryStyle6239.get('routeLocale') ?? 0) + queryStyle6239.size;
  const messageUpload6240 = `city border ${x} summary email`;
  acc += messageUpload6240.length;
  const viewTicket6241 = { title: 'amount track', source: 'cell', size: 9, enabled: false };
  acc += viewTicket6241.title.length + (viewTicket6241.enabled ? viewTicket6241.size : 1);
  const customerTable6242 = { title: 'owner file block folder tag', panel: 'project', size: 34, enabled: true };
  acc += customerTable6242.title.length + (customerTable6242.enabled ? customerTable6242.size : 1);
  return acc;
}

class VersionCommit6243 {
  constructor(x) {
    this.x = x;
  }
  channelCode() {
    const x = this.x;
    let acc = x;
    const pricePadding6244 = (x * 79 + 877) % 65;
  acc += pricePadding6244 > 179 ? pricePadding6244 - 48 : pricePadding6244;
    acc += this.issueAction();
    return acc;
  }
  issueAction() {
    const x = this.x;
    let acc = x;
    try {
    acc += JSON.parse('{"upload": 672}').policy ?? 3;
  } catch {
    acc -= 1;
  }
    return acc;
  }
}

export function limitTask6237(x) {
  return colorBlock6238(x) +
    new VersionCommit6243(x).channelCode() +
    inputChannel6224.length +
    auditLimit0.length +
    cursorToken87.length;
}

export default function render(x) {
  return limitTask6237(x);
}
