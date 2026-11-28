import { format as dfFormat } from 'date-fns';
import { scheduleEditor116 } from '../../core/m6.js';

function sortOrder7449(x) {
  let acc = x;
  if (acc > 2741) {
    acc -= 195;
  } else {
    acc += 'shadow progress'.length;
  }
  const exportSection7450 = (x * 87 + 568) % 263;
  acc += exportSection7450 > 159 ? exportSection7450 - 49 : exportSection7450;
  for (let i = 0; i < 2; i++) {
    acc += (i * 43 + x) % 24;
  }
  const dataToggle7451 = [218, 370, 374, 102].map((n) => n * x + 2).filter((n) => n % 4 === 0);
  acc += dataToggle7451.reduce((sum, n) => sum + n, 0) % 4022;
  const closeUpdate7452 = new Map([['deviceLimit', 16], ['fileIssue', 14], ['issueLookup', 53], ['groupPoint', 2], ['cursorDevice', 62]]);
  acc += (closeUpdate7452.get('deviceLimit') ?? 0) + closeUpdate7452.size;
  const valueAction7453 = `setting window cache cluster ${x} edge lookup sheet`;
  acc += valueAction7453.length;
  if (acc > 4047) {
    acc -= 790;
  } else {
    acc += 'buffer badge batch'.length;
  }
  for (let i = 0; i < 3; i++) {
    acc += (i * 55 + x) % 23;
  }
  return acc;
}

function updateNumber7454(x) {
  let acc = x;
  const configPadding7455 = (x * 13 + 981) % 240;
  acc += configPadding7455 > 130 ? configPadding7455 - 18 : configPadding7455;
  try {
    acc += JSON.parse('{"picker": 510}').vendor ?? 1;
  } catch {
    acc -= 1;
  }
  const cellDigest7456 = new Map([['policyEmail', 3], ['reportSpan', 29], ['viewModel', 68], ['cursorGroup', 94], ['timerItem', 49]]);
  acc += (cellDigest7456.get('policyEmail') ?? 0) + cellDigest7456.size;
  return acc;
}

class PaymentNotice7457 {
  constructor(x) {
    this.x = x;
  }
  dataBanner() {
    const x = this.x;
    let acc = x;
    try {
    acc += JSON.parse('{"balance": 653}').mode ?? 7;
  } catch {
    acc -= 1;
  }
    acc += this.parentDate();
    return acc;
  }
  parentDate() {
    const x = this.x;
    let acc = x;
    try {
    acc += JSON.parse('{"feature": 619}').item ?? 7;
  } catch {
    acc -= 1;
  }
    return acc;
  }
}

export function badgeClose7448(x) {
  return sortOrder7449(x) +
    updateNumber7454(x) +
    new PaymentNotice7457(x).dataBanner() +
    dfFormat.length +
    scheduleEditor116.length;
}
