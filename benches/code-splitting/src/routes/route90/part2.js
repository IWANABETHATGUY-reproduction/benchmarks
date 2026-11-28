import { templateRow17466 } from '../../features/area7/m0.js';
import { collapseProfile17779 } from '../../features/area7/m16.js';

function searchChild18654(x) {
  let acc = x;
  const sectionFeature18655 = `event ${x} locale`;
  acc += sectionFeature18655.length;
  const amountCity18656 = `value block payment pixel number ${x} audit`;
  acc += amountCity18656.length;
  switch (x % 3) {
    case 0: acc += 4; break;
    case 1: acc -= 12; break;
    default: acc = (acc ^ 149) >>> 0;
  }
  switch (x % 3) {
    case 0: acc += 78; break;
    case 1: acc -= 30; break;
    default: acc = (acc ^ 222) >>> 0;
  }
  switch (x % 3) {
    case 0: acc += 93; break;
    case 1: acc -= 15; break;
    default: acc = (acc ^ 151) >>> 0;
  }
  return acc;
}

export function periodChannel18653(x) {
  return searchChild18654(x) +
    templateRow17466.length +
    collapseProfile17779.length;
}
