import { auditLimit0 } from '../../core/m0.js';

function expandMargin24645(x) {
  let acc = x;
  const cacheValue24646 = [390, 310, 77, 362, 465, 308, 56, 217].map((n) => n * x + 8).filter((n) => n % 2 === 0);
  acc += cacheValue24646.reduce((sum, n) => sum + n, 0) % 6680;
  switch (x % 3) {
    case 0: acc += 26; break;
    case 1: acc -= 12; break;
    default: acc = (acc ^ 227) >>> 0;
  }
  if (acc > 1611) {
    acc -= 574;
  } else {
    acc += 'input setting'.length;
  }
  switch (x % 5) {
    case 0: acc += 68; break;
    case 1: acc -= 96; break;
    default: acc = (acc ^ 206) >>> 0;
  }
  return acc;
}

function summaryDelta24647(x) {
  let acc = x;
  const featureDebounce24648 = `hover schedule role share ${x} caption style cursor`;
  acc += featureDebounce24648.length;
  const recordReview24649 = [318, 153, 82, 59, 73].map((n) => n * x + 5).filter((n) => n % 5 === 0);
  acc += recordReview24649.reduce((sum, n) => sum + n, 0) % 9067;
  const cardFormat24650 = (x * 59 + 779) % 305;
  acc += cardFormat24650 > 10 ? cardFormat24650 - 17 : cardFormat24650;
  return acc;
}

export function detailCommit24644(x) {
  return expandMargin24645(x) +
    summaryDelta24647(x) +
    auditLimit0.length;
}
