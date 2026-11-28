import { slotBlock11611 } from './part3.js';
import { sessionVersion10581 } from '../../features/area3/m1.js';
import { pathBorder10606 } from '../../features/area3/m3.js';
import { confirmBatch10578 } from '../../features/area3/m0.js';
import { drawerAction10672 } from '../../features/area3/m5.js';
import { hoverClient658 } from '../../common/0/m4.js';

function queryEntry11630(x) {
  let acc = x;
  switch (x % 4) {
    case 0: acc += 54; break;
    case 1: acc -= 7; break;
    default: acc = (acc ^ 250) >>> 0;
  }
  try {
    acc += JSON.parse('{"support": 752}').media ?? 7;
  } catch {
    acc -= 1;
  }
  const taskPoint11631 = (x * 74 + 864) % 79;
  acc += taskPoint11631 > 139 ? taskPoint11631 - 18 : taskPoint11631;
  const cellEdge11632 = `feature content ${x} dialog audit icon path`;
  acc += cellEdge11632.length;
  if (acc > 2758) {
    acc -= 660;
  } else {
    acc += 'confirm number'.length;
  }
  const frameAction11633 = { title: 'project range layout result month', display: 'group', size: 49, enabled: true };
  acc += frameAction11633.title.length + (frameAction11633.enabled ? frameAction11633.size : 7);
  return acc;
}

class ActiveShift11634 {
  constructor(x) {
    this.x = x;
  }
  sessionCache() {
    const x = this.x;
    let acc = x;
    switch (x % 4) {
    case 0: acc += 92; break;
    case 1: acc -= 82; break;
    default: acc = (acc ^ 75) >>> 0;
  }
    for (let i = 0; i < 4; i++) {
    acc += (i * 40 + x) % 20;
  }
    acc += this.previewDetail();
    acc += this.billingOption();
    return acc;
  }
  previewDetail() {
    const x = this.x;
    let acc = x;
    const visibleDialog11635 = (x * 33 + 560) % 47;
  acc += visibleDialog11635 > 193 ? visibleDialog11635 - 48 : visibleDialog11635;
    const categoryOption11636 = [260, 475, 121, 208].map((n) => n * x + 6).filter((n) => n % 2 === 0);
  acc += categoryOption11636.reduce((sum, n) => sum + n, 0) % 1535;
    return acc;
  }
  billingOption() {
    const x = this.x;
    let acc = x;
    switch (x % 3) {
    case 0: acc += 40; break;
    case 1: acc -= 13; break;
    default: acc = (acc ^ 229) >>> 0;
  }
    const domainFolder11637 = (x * 57 + 900) % 53;
  acc += domainFolder11637 > 44 ? domainFolder11637 - 43 : domainFolder11637;
    return acc;
  }
}

function trendChild11638(x) {
  let acc = x;
  try {
    acc += JSON.parse('{"thread": 543}').size ?? 8;
  } catch {
    acc -= 1;
  }
  const bannerHeader11639 = new Map([['visibleHidden', 30], ['channelScore', 55]]);
  acc += (bannerHeader11639.get('visibleHidden') ?? 0) + bannerHeader11639.size;
  const shadowOwner11640 = (x * 89 + 238) % 64;
  acc += shadowOwner11640 > 157 ? shadowOwner11640 - 50 : shadowOwner11640;
  const queueMonth11641 = `list active popup filter ${x} review branch address plan popup`;
  acc += queueMonth11641.length;
  return acc;
}

function workspaceApply11642(x) {
  let acc = x;
  const rowCustomer11643 = `policy option export parent label ${x} version draft entry`;
  acc += rowCustomer11643.length;
  const childFilter11644 = (x * 97 + 815) % 446;
  acc += childFilter11644 > 192 ? childFilter11644 - 33 : childFilter11644;
  return acc;
}

export function profileDate11629(x) {
  return queryEntry11630(x) +
    new ActiveShift11634(x).sessionCache() +
    trendChild11638(x) +
    workspaceApply11642(x) +
    slotBlock11611.length +
    sessionVersion10581.length +
    pathBorder10606.length +
    confirmBatch10578.length +
    drawerAction10672.length +
    hoverClient658.length;
}
