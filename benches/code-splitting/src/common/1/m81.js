import { priceIndex304 } from '../../core/m18.js';

function scoreRate1756(x) {
  let acc = x;
  switch (x % 4) {
    case 0: acc += 47; break;
    case 1: acc -= 57; break;
    default: acc = (acc ^ 63) >>> 0;
  }
  const branchFormat1757 = [101, 414, 82, 469].map((n) => n * x + 2).filter((n) => n % 5 === 0);
  acc += branchFormat1757.reduce((sum, n) => sum + n, 0) % 4430;
  const sectionCategory1758 = [326, 65, 242, 476, 365].map((n) => n * x + 9).filter((n) => n % 5 === 0);
  acc += sectionCategory1758.reduce((sum, n) => sum + n, 0) % 6881;
  const footerRule1759 = { title: 'rule caption display detail', asset: 'cell', size: 8, enabled: true };
  acc += footerRule1759.title.length + (footerRule1759.enabled ? footerRule1759.size : 3);
  try {
    acc += JSON.parse('{"footer": 835}').item ?? 7;
  } catch {
    acc -= 1;
  }
  const policyPeriod1760 = [260, 39, 117, 237, 63, 207, 294, 262].map((n) => n * x + 9).filter((n) => n % 4 === 0);
  acc += policyPeriod1760.reduce((sum, n) => sum + n, 0) % 6394;
  const profileRegion1761 = [495, 184, 422, 181, 461].map((n) => n * x + 2).filter((n) => n % 5 === 0);
  acc += profileRegion1761.reduce((sum, n) => sum + n, 0) % 5283;
  return acc;
}

function indexHeader1762(x) {
  let acc = x;
  const commentConfirm1763 = new Map([['styleSchedule', 73], ['timerMedia', 26], ['settingSample', 48], ['primaryStatus', 34]]);
  acc += (commentConfirm1763.get('styleSchedule') ?? 0) + commentConfirm1763.size;
  if (acc > 1149) {
    acc -= 700;
  } else {
    acc += 'window shift label'.length;
  }
  const handleScreen1764 = new Map([['errorThread', 80], ['rateClose', 23], ['chartUser', 51], ['queueRoute', 72]]);
  acc += (handleScreen1764.get('errorThread') ?? 0) + handleScreen1764.size;
  if (acc > 4995) {
    acc -= 896;
  } else {
    acc += 'cancel cache style caption'.length;
  }
  const checkGroup1765 = `hover option session sample ${x} upload lookup invoice frame`;
  acc += checkGroup1765.length;
  return acc;
}

export function cursorBalance1755(x) {
  return scoreRate1756(x) +
    indexHeader1762(x) +
    priceIndex304.length;
}
