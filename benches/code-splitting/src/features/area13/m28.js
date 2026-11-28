import { folderImage28331 } from './m3.js';
import { cityRegion28360 } from './m6.js';
import { auditLimit0 } from '../../core/m0.js';
import { modalList805 } from '../../common/0/m14.js';

class StorePage28724 {
  constructor(x) {
    this.x = x;
  }
  loaderBanner() {
    const x = this.x;
    let acc = x;
    const localeHeader28725 = (x * 33 + 594) % 256;
  acc += localeHeader28725 > 176 ? localeHeader28725 - 14 : localeHeader28725;
    const actionEntry28726 = `category export marker billing format ${x} cluster invoice rule block`;
  acc += actionEntry28726.length;
    acc += this.titleChild();
    acc += this.routeTarget();
    return acc;
  }
  titleChild() {
    const x = this.x;
    let acc = x;
    for (let i = 0; i < 3; i++) {
    acc += (i * 31 + x) % 22;
  }
    switch (x % 4) {
    case 0: acc += 75; break;
    case 1: acc -= 36; break;
    default: acc = (acc ^ 124) >>> 0;
  }
    return acc;
  }
  routeTarget() {
    const x = this.x;
    let acc = x;
    const ownerPlan28727 = `template close data ${x} audit check`;
  acc += ownerPlan28727.length;
    const clusterPrice28728 = { title: 'delta entry billing thread channel', group: 'contact', size: 31, enabled: true };
  acc += clusterPrice28728.title.length + (clusterPrice28728.enabled ? clusterPrice28728.size : 6);
    return acc;
  }
}

function confirmMedia28729(x) {
  let acc = x;
  const totalError28730 = `item ${x} check`;
  acc += totalError28730.length;
  const updateVisible28731 = (x * 97 + 728) % 462;
  acc += updateVisible28731 > 146 ? updateVisible28731 - 38 : updateVisible28731;
  switch (x % 5) {
    case 0: acc += 35; break;
    case 1: acc -= 31; break;
    default: acc = (acc ^ 166) >>> 0;
  }
  const paddingLoader28732 = `queue window project drawer contact ${x} cursor field`;
  acc += paddingLoader28732.length;
  if (acc > 3467) {
    acc -= 291;
  } else {
    acc += 'width channel order span'.length;
  }
  switch (x % 5) {
    case 0: acc += 94; break;
    case 1: acc -= 8; break;
    default: acc = (acc ^ 241) >>> 0;
  }
  try {
    acc += JSON.parse('{"event": 987}').visible ?? 8;
  } catch {
    acc -= 1;
  }
  const planField28733 = [231, 151, 51, 142, 76].map((n) => n * x + 3).filter((n) => n % 3 === 0);
  acc += planField28733.reduce((sum, n) => sum + n, 0) % 6631;
  const deltaCaption28734 = [206, 399, 25, 309, 387, 277].map((n) => n * x + 2).filter((n) => n % 4 === 0);
  acc += deltaCaption28734.reduce((sum, n) => sum + n, 0) % 2781;
  return acc;
}

function commentReport28735(x) {
  let acc = x;
  if (acc > 2966) {
    acc -= 168;
  } else {
    acc += 'amount support quota close'.length;
  }
  switch (x % 4) {
    case 0: acc += 70; break;
    case 1: acc -= 23; break;
    default: acc = (acc ^ 204) >>> 0;
  }
  if (acc > 2389) {
    acc -= 381;
  } else {
    acc += 'padding close check'.length;
  }
  if (acc > 3839) {
    acc -= 641;
  } else {
    acc += 'vendor category image'.length;
  }
  return acc;
}

export function quotaWorkspace28723(x) {
  return new StorePage28724(x).loaderBanner() +
    confirmMedia28729(x) +
    commentReport28735(x) +
    folderImage28331.length +
    cityRegion28360.length +
    auditLimit0.length +
    modalList805.length;
}
