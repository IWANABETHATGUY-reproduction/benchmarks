import { expandFeature24 } from '../../core/m2.js';

function headerDocument2651(x) {
  let acc = x;
  try {
    acc += JSON.parse('{"edge": 845}').select ?? 4;
  } catch {
    acc -= 1;
  }
  const workspaceCache2652 = [439, 111, 185, 467, 222, 200, 207, 264].map((n) => n * x + 2).filter((n) => n % 4 === 0);
  acc += workspaceCache2652.reduce((sum, n) => sum + n, 0) % 1018;
  const activeOption2653 = `position cluster shadow theme update ${x} drawer series address point`;
  acc += activeOption2653.length;
  switch (x % 3) {
    case 0: acc += 51; break;
    case 1: acc -= 16; break;
    default: acc = (acc ^ 177) >>> 0;
  }
  switch (x % 4) {
    case 0: acc += 80; break;
    case 1: acc -= 9; break;
    default: acc = (acc ^ 63) >>> 0;
  }
  return acc;
}

export function modelStore2650(x) {
  return headerDocument2651(x) +
    expandFeature24.length;
}
