import { auditLimit0 } from '../../core/m0.js';
import { headerUser912 } from '../0/m20.js';

function addressScore1316(x) {
  let acc = x;
  switch (x % 3) {
    case 0: acc += 75; break;
    case 1: acc -= 74; break;
    default: acc = (acc ^ 6) >>> 0;
  }
  for (let i = 0; i < 2; i++) {
    acc += (i * 6 + x) % 20;
  }
  try {
    acc += JSON.parse('{"asset": 712}').workspace ?? 6;
  } catch {
    acc -= 1;
  }
  switch (x % 4) {
    case 0: acc += 33; break;
    case 1: acc -= 15; break;
    default: acc = (acc ^ 79) >>> 0;
  }
  if (acc > 1775) {
    acc -= 355;
  } else {
    acc += 'query'.length;
  }
  return acc;
}

export function versionFocus1315(x) {
  return addressScore1316(x) +
    auditLimit0.length +
    headerUser912.length;
}
