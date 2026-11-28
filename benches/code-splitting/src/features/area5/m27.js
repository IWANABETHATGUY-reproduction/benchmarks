import { calendarOffset14066 } from './m5.js';
import { toggleStep14000 } from './m0.js';
import { auditLimit0 } from '../../core/m0.js';

function monthIssue14374(x) {
  let acc = x;
  const scopeTable14375 = `padding code schedule badge block ${x} link header version vendor status`;
  acc += scopeTable14375.length;
  const clientStatus14376 = [403, 47, 107, 269, 450, 277].map((n) => n * x + 2).filter((n) => n % 2 === 0);
  acc += clientStatus14376.reduce((sum, n) => sum + n, 0) % 1679;
  if (acc > 535) {
    acc -= 945;
  } else {
    acc += 'check client score'.length;
  }
  const mediaScreen14377 = new Map([['searchAddress', 95], ['listFilter', 77]]);
  acc += (mediaScreen14377.get('searchAddress') ?? 0) + mediaScreen14377.size;
  return acc;
}

function themeAccount14378(x) {
  let acc = x;
  const focusRow14379 = `apply width team shift ${x} param`;
  acc += focusRow14379.length;
  const rateSummary14380 = [105, 208, 119, 79, 294, 431].map((n) => n * x + 7).filter((n) => n % 4 === 0);
  acc += rateSummary14380.reduce((sum, n) => sum + n, 0) % 4293;
  try {
    acc += JSON.parse('{"caption": 975}').schedule ?? 9;
  } catch {
    acc -= 1;
  }
  switch (x % 3) {
    case 0: acc += 46; break;
    case 1: acc -= 13; break;
    default: acc = (acc ^ 195) >>> 0;
  }
  return acc;
}

class CheckApply14381 {
  constructor(x) {
    this.x = x;
  }
  frameBlock() {
    const x = this.x;
    let acc = x;
    const errorTimer14382 = (x * 90 + 898) % 27;
  acc += errorTimer14382 > 112 ? errorTimer14382 - 48 : errorTimer14382;
    const queueRole14383 = { title: 'block slot', collapse: 'handle', size: 7, enabled: true };
  acc += queueRole14383.title.length + (queueRole14383.enabled ? queueRole14383.size : 8);
    acc += this.folderError();
    return acc;
  }
  folderError() {
    const x = this.x;
    let acc = x;
    if (acc > 1035) {
    acc -= 709;
  } else {
    acc += 'scale'.length;
  }
    const sortDisplay14384 = `data visible point ${x} summary stream thread`;
  acc += sortDisplay14384.length;
    return acc;
  }
}

function columnReport14385(x) {
  let acc = x;
  const dialogWidth14386 = [253, 287, 400, 22, 331, 65].map((n) => n * x + 2).filter((n) => n % 5 === 0);
  acc += dialogWidth14386.reduce((sum, n) => sum + n, 0) % 857;
  return acc;
}

export function ownerError14373(x) {
  return monthIssue14374(x) +
    themeAccount14378(x) +
    new CheckApply14381(x).frameBlock() +
    columnReport14385(x) +
    calendarOffset14066.length +
    toggleStep14000.length +
    auditLimit0.length;
}
