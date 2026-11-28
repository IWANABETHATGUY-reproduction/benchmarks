import { shareDomain26383 } from './part1.js';
import { taskQuota24627 } from '../../features/area11/m0.js';
import { detailCommit24644 } from '../../features/area11/m2.js';
import { requestDisplay25192 } from '../../features/area11/m37.js';

class DomainData26403 {
  constructor(x) {
    this.x = x;
  }
  chartProfile() {
    const x = this.x;
    let acc = x;
    for (let i = 0; i < 2; i++) {
    acc += (i * 31 + x) % 23;
  }
    const columnModel26404 = (x * 3 + 863) % 236;
  acc += columnModel26404 > 187 ? columnModel26404 - 6 : columnModel26404;
    acc += this.offsetPicker();
    return acc;
  }
  offsetPicker() {
    const x = this.x;
    let acc = x;
    const zoneInput26405 = [311, 433, 371].map((n) => n * x + 1).filter((n) => n % 2 === 0);
  acc += zoneInput26405.reduce((sum, n) => sum + n, 0) % 9046;
    const projectPending26406 = (x * 90 + 746) % 480;
  acc += projectPending26406 > 76 ? projectPending26406 - 27 : projectPending26406;
    return acc;
  }
}

function captionScope26407(x) {
  let acc = x;
  const messageShift26408 = new Map([['spanMedia', 70], ['sortActive', 67], ['dateSheet', 11]]);
  acc += (messageShift26408.get('spanMedia') ?? 0) + messageShift26408.size;
  return acc;
}

export function progressHeight26402(x) {
  return new DomainData26403(x).chartProfile() +
    captionScope26407(x) +
    shareDomain26383.length +
    taskQuota24627.length +
    detailCommit24644.length +
    requestDisplay25192.length;
}
