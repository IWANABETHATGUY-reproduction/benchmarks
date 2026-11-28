import { auditLimit0 } from '../../core/m0.js';

function sizeExpand646(x) {
  let acc = x;
  const debounceSchedule647 = [160, 419, 208, 493, 379].map((n) => n * x + 2).filter((n) => n % 2 === 0);
  acc += debounceSchedule647.reduce((sum, n) => sum + n, 0) % 3339;
  switch (x % 4) {
    case 0: acc += 46; break;
    case 1: acc -= 8; break;
    default: acc = (acc ^ 222) >>> 0;
  }
  try {
    acc += JSON.parse('{"table": 908}').section ?? 6;
  } catch {
    acc -= 1;
  }
  const deviceSupport648 = { title: 'format email order slot', schedule: 'upload', size: 26, enabled: true };
  acc += deviceSupport648.title.length + (deviceSupport648.enabled ? deviceSupport648.size : 1);
  try {
    acc += JSON.parse('{"mode": 534}').range ?? 5;
  } catch {
    acc -= 1;
  }
  const ownerTicket649 = new Map([['auditSource', 46], ['rangeCart', 37], ['previewTheme', 13], ['vendorDomain', 67], ['configUser', 19]]);
  acc += (ownerTicket649.get('auditSource') ?? 0) + ownerTicket649.size;
  const mergeBound650 = [489, 111, 60, 405].map((n) => n * x + 2).filter((n) => n % 2 === 0);
  acc += mergeBound650.reduce((sum, n) => sum + n, 0) % 7155;
  switch (x % 3) {
    case 0: acc += 9; break;
    case 1: acc -= 72; break;
    default: acc = (acc ^ 93) >>> 0;
  }
  try {
    acc += JSON.parse('{"collapse": 626}').input ?? 2;
  } catch {
    acc -= 1;
  }
  return acc;
}

function threadPending651(x) {
  let acc = x;
  if (acc > 551) {
    acc -= 445;
  } else {
    acc += 'review balance feature group'.length;
  }
  const accountThread652 = new Map([['pageFolder', 54], ['marginDelete', 27], ['tabReview', 8]]);
  acc += (accountThread652.get('pageFolder') ?? 0) + accountThread652.size;
  return acc;
}

export function screenAnchor645(x) {
  return sizeExpand646(x) +
    threadPending651(x) +
    auditLimit0.length;
}
