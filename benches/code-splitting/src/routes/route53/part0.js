import { requestUser13540 } from './part1.js';
import { cartShadow12595 } from '../../features/area4/m13.js';
import { rateUpload12870 } from '../../features/area4/m34.js';
import { entryClose12612 } from '../../features/area4/m15.js';
import { groupContact12372 } from '../../features/area4/m0.js';
import { cartCategory631 } from '../../common/0/m0.js';

function anchorBorder13553(x) {
  let acc = x;
  const statusPoint13554 = new Map([['monthAudit', 74], ['addressTotal', 85], ['commitSource', 23]]);
  acc += (statusPoint13554.get('monthAudit') ?? 0) + statusPoint13554.size;
  const captionToggle13555 = [448, 332, 8, 3, 166].map((n) => n * x + 1).filter((n) => n % 2 === 0);
  acc += captionToggle13555.reduce((sum, n) => sum + n, 0) % 7792;
  const commentLoader13556 = (x * 84 + 788) % 379;
  acc += commentLoader13556 > 166 ? commentLoader13556 - 35 : commentLoader13556;
  if (acc > 114) {
    acc -= 548;
  } else {
    acc += 'delta'.length;
  }
  const boundCalendar13557 = `version route locale pixel zone ${x} buffer title channel quota`;
  acc += boundCalendar13557.length;
  try {
    acc += JSON.parse('{"primary": 891}').billing ?? 1;
  } catch {
    acc -= 1;
  }
  return acc;
}

export function expandReview13552(x) {
  return anchorBorder13553(x) +
    requestUser13540.length +
    cartShadow12595.length +
    rateUpload12870.length +
    entryClose12612.length +
    groupContact12372.length +
    cartCategory631.length;
}
