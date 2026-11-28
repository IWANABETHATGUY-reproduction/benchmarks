import { userStep23403 } from '../../features/area10/m36.js';
import { commitDelta22870 } from '../../features/area10/m5.js';
import { auditLimit0 } from '../../core/m0.js';

class SearchWorkspace24584 {
  constructor(x) {
    this.x = x;
  }
  imageLoader() {
    const x = this.x;
    let acc = x;
    const ownerQueue24585 = [74, 186, 344, 500, 50, 235].map((n) => n * x + 5).filter((n) => n % 5 === 0);
  acc += ownerQueue24585.reduce((sum, n) => sum + n, 0) % 7673;
    for (let i = 0; i < 2; i++) {
    acc += (i * 13 + x) % 16;
  }
    for (let i = 0; i < 2; i++) {
    acc += (i * 29 + x) % 22;
  }
    const windowCluster24586 = { title: 'cancel export active bound document', apply: 'progress', size: 54, enabled: false };
  acc += windowCluster24586.title.length + (windowCluster24586.enabled ? windowCluster24586.size : 6);
    switch (x % 3) {
    case 0: acc += 71; break;
    case 1: acc -= 18; break;
    default: acc = (acc ^ 36) >>> 0;
  }
    return acc;
  }
}

function deviceProject24587(x) {
  let acc = x;
  for (let i = 0; i < 2; i++) {
    acc += (i * 9 + x) % 25;
  }
  return acc;
}

export function errorLabel24583(x) {
  return new SearchWorkspace24584(x).imageLoader() +
    deviceProject24587(x) +
    userStep23403.length +
    commitDelta22870.length +
    auditLimit0.length;
}
