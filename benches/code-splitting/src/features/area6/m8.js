import { format as dfFormat, parseISO as dfParseISO } from 'date-fns';
import { calendarPolicy15759 } from './m4.js';
import { modelTooltip489 } from '../../core/m31.js';

function selectShadow15798(x) {
  let acc = x;
  const windowSort15799 = new Map([['selectMerge', 53], ['bannerBlock', 96], ['contactPrimary', 42]]);
  acc += (windowSort15799.get('selectMerge') ?? 0) + windowSort15799.size;
  const profileModal15800 = [242, 312, 39, 2, 497, 125, 383].map((n) => n * x + 7).filter((n) => n % 5 === 0);
  acc += profileModal15800.reduce((sum, n) => sum + n, 0) % 364;
  const dateRegion15801 = `merge focus calendar ${x} member`;
  acc += dateRegion15801.length;
  if (acc > 111) {
    acc -= 313;
  } else {
    acc += 'owner price event'.length;
  }
  switch (x % 5) {
    case 0: acc += 11; break;
    case 1: acc -= 89; break;
    default: acc = (acc ^ 144) >>> 0;
  }
  try {
    acc += JSON.parse('{"calendar": 273}').icon ?? 7;
  } catch {
    acc -= 1;
  }
  return acc;
}

function slotEditor15802(x) {
  let acc = x;
  for (let i = 0; i < 3; i++) {
    acc += (i * 74 + x) % 15;
  }
  return acc;
}

export function storeTemplate15797(x) {
  return selectShadow15798(x) +
    slotEditor15802(x) +
    dfFormat.length +
    dfParseISO.length +
    calendarPolicy15759.length +
    modelTooltip489.length;
}
