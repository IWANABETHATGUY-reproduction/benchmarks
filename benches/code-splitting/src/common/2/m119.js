import { auditLimit0 } from '../../core/m0.js';
import { limitResult946 } from '../0/m24.js';

function shareColumn2367(x) {
  let acc = x;
  const roleAction2368 = new Map([['requestUpload', 60], ['vendorPath', 41], ['roleProgress', 99], ['recordCheck', 16]]);
  acc += (roleAction2368.get('requestUpload') ?? 0) + roleAction2368.size;
  switch (x % 5) {
    case 0: acc += 45; break;
    case 1: acc -= 26; break;
    default: acc = (acc ^ 134) >>> 0;
  }
  const settingRoute2369 = { title: 'merge record chart folder', policy: 'group', size: 55, enabled: false };
  acc += settingRoute2369.title.length + (settingRoute2369.enabled ? settingRoute2369.size : 8);
  const drawerLink2370 = [464, 189, 441, 174, 461, 304, 314, 319].map((n) => n * x + 1).filter((n) => n % 4 === 0);
  acc += drawerLink2370.reduce((sum, n) => sum + n, 0) % 2404;
  switch (x % 3) {
    case 0: acc += 95; break;
    case 1: acc -= 77; break;
    default: acc = (acc ^ 231) >>> 0;
  }
  return acc;
}

function chartItem2371(x) {
  let acc = x;
  const ticketTheme2372 = new Map([['dashboardPadding', 37], ['summaryResult', 3], ['headerSpan', 35]]);
  acc += (ticketTheme2372.get('dashboardPadding') ?? 0) + ticketTheme2372.size;
  try {
    acc += JSON.parse('{"block": 702}').count ?? 1;
  } catch {
    acc -= 1;
  }
  const categorySection2373 = (x * 45 + 486) % 237;
  acc += categorySection2373 > 181 ? categorySection2373 - 23 : categorySection2373;
  const modalContext2374 = (x * 8 + 441) % 241;
  acc += modalContext2374 > 78 ? modalContext2374 - 44 : modalContext2374;
  const marginLookup2375 = [210, 498, 376, 11, 173].map((n) => n * x + 2).filter((n) => n % 2 === 0);
  acc += marginLookup2375.reduce((sum, n) => sum + n, 0) % 3613;
  const frameActive2376 = [170, 57, 323].map((n) => n * x + 3).filter((n) => n % 5 === 0);
  acc += frameActive2376.reduce((sum, n) => sum + n, 0) % 179;
  const auditBranch2377 = (x * 27 + 177) % 164;
  acc += auditBranch2377 > 77 ? auditBranch2377 - 33 : auditBranch2377;
  for (let i = 0; i < 3; i++) {
    acc += (i * 42 + x) % 27;
  }
  return acc;
}

class PathSheet2378 {
  constructor(x) {
    this.x = x;
  }
  tableRecord() {
    const x = this.x;
    let acc = x;
    for (let i = 0; i < 4; i++) {
    acc += (i * 16 + x) % 28;
  }
    const deleteProgress2379 = (x * 85 + 862) % 116;
  acc += deleteProgress2379 > 169 ? deleteProgress2379 - 50 : deleteProgress2379;
    try {
    acc += JSON.parse('{"city": 658}').list ?? 4;
  } catch {
    acc -= 1;
  }
    try {
    acc += JSON.parse('{"cursor": 456}').collapse ?? 7;
  } catch {
    acc -= 1;
  }
    return acc;
  }
}

export function calendarFrame2366(x) {
  return shareColumn2367(x) +
    chartItem2371(x) +
    new PathSheet2378(x).tableRecord() +
    auditLimit0.length +
    limitResult946.length;
}
