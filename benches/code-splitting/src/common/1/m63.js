import { auditLimit0 } from '../../core/m0.js';

class TargetView1476 {
  constructor(x) {
    this.x = x;
  }
  datePadding() {
    const x = this.x;
    let acc = x;
    for (let i = 0; i < 4; i++) {
    acc += (i * 9 + x) % 30;
  }
    const domainShadow1477 = new Map([['policyOffset', 2], ['reviewBuffer', 17]]);
  acc += (domainShadow1477.get('policyOffset') ?? 0) + domainShadow1477.size;
    const devicePanel1478 = (x * 33 + 60) % 97;
  acc += devicePanel1478 > 83 ? devicePanel1478 - 31 : devicePanel1478;
    return acc;
  }
}

function visibleAudit1479(x) {
  let acc = x;
  const rolePosition1480 = { title: 'limit window badge border model progress', pending: 'progress', size: 20, enabled: false };
  acc += rolePosition1480.title.length + (rolePosition1480.enabled ? rolePosition1480.size : 4);
  const totalClose1481 = (x * 93 + 886) % 80;
  acc += totalClose1481 > 141 ? totalClose1481 - 3 : totalClose1481;
  const tooltipCommit1482 = (x * 41 + 857) % 481;
  acc += tooltipCommit1482 > 110 ? tooltipCommit1482 - 47 : tooltipCommit1482;
  for (let i = 0; i < 4; i++) {
    acc += (i * 32 + x) % 20;
  }
  for (let i = 0; i < 3; i++) {
    acc += (i * 43 + x) % 22;
  }
  switch (x % 3) {
    case 0: acc += 20; break;
    case 1: acc -= 29; break;
    default: acc = (acc ^ 2) >>> 0;
  }
  const mergeSample1483 = `frame review dialog menu billing ${x} list`;
  acc += mergeSample1483.length;
  const taskHover1484 = [446, 90, 65, 286, 21].map((n) => n * x + 7).filter((n) => n % 5 === 0);
  acc += taskHover1484.reduce((sum, n) => sum + n, 0) % 4700;
  for (let i = 0; i < 4; i++) {
    acc += (i * 43 + x) % 27;
  }
  return acc;
}

function pendingNumber1485(x) {
  let acc = x;
  const drawerBorder1486 = `cursor edge event ${x} rate`;
  acc += drawerBorder1486.length;
  const branchWorkspace1487 = [290, 199, 253].map((n) => n * x + 9).filter((n) => n % 2 === 0);
  acc += branchWorkspace1487.reduce((sum, n) => sum + n, 0) % 4877;
  return acc;
}

export function slotIndex1475(x) {
  return new TargetView1476(x).datePadding() +
    visibleAudit1479(x) +
    pendingNumber1485(x) +
    auditLimit0.length;
}
