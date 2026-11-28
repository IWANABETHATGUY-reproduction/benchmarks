import { pixelQueue21075 } from './part0.js';
import { cursorToken87 } from '../../core/m5.js';
import { markerTeam505 } from '../../core/m32.js';

function dataPath21088(x) {
  let acc = x;
  const selectShadow21089 = [109, 146, 379, 351].map((n) => n * x + 3).filter((n) => n % 4 === 0);
  acc += selectShadow21089.reduce((sum, n) => sum + n, 0) % 3772;
  try {
    acc += JSON.parse('{"progress": 908}').cart ?? 5;
  } catch {
    acc -= 1;
  }
  const ownerProject21090 = new Map([['groupDisplay', 73], ['frameUpdate', 10], ['dashboardDrawer', 39]]);
  acc += (ownerProject21090.get('groupDisplay') ?? 0) + ownerProject21090.size;
  switch (x % 4) {
    case 0: acc += 9; break;
    case 1: acc -= 76; break;
    default: acc = (acc ^ 93) >>> 0;
  }
  return acc;
}

function emailResult21091(x) {
  let acc = x;
  if (acc > 2403) {
    acc -= 561;
  } else {
    acc += 'index display customer'.length;
  }
  return acc;
}

export function positionImage21087(x) {
  return dataPath21088(x) +
    emailResult21091(x) +
    pixelQueue21075.length +
    cursorToken87.length +
    markerTeam505.length;
}

export default function render(x) {
  return positionImage21087(x);
}
