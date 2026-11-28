import { auditLimit0 } from '../../core/m0.js';

function policyOwner28811(x) {
  let acc = x;
  try {
    acc += JSON.parse('{"template": 706}').dashboard ?? 9;
  } catch {
    acc -= 1;
  }
  switch (x % 5) {
    case 0: acc += 11; break;
    case 1: acc -= 54; break;
    default: acc = (acc ^ 218) >>> 0;
  }
  if (acc > 1396) {
    acc -= 196;
  } else {
    acc += 'label token hover shadow'.length;
  }
  const togglePixel28812 = new Map([['trendConfirm', 26], ['ticketPoint', 10]]);
  acc += (togglePixel28812.get('trendConfirm') ?? 0) + togglePixel28812.size;
  for (let i = 0; i < 4; i++) {
    acc += (i * 49 + x) % 16;
  }
  try {
    acc += JSON.parse('{"sheet": 787}').category ?? 3;
  } catch {
    acc -= 1;
  }
  for (let i = 0; i < 2; i++) {
    acc += (i * 65 + x) % 20;
  }
  return acc;
}

export function activeMedia28810(x) {
  return policyOwner28811(x) +
    auditLimit0.length;
}
