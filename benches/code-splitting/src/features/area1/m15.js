import { differenceInCalendarDays as dfDifferenceInCalendarDays, endOfMonth as dfEndOfMonth, formatDistance as dfFormatDistance } from 'date-fns';
import { badgeClose7448 } from './m9.js';
import { optionEdge69 } from '../../core/m4.js';
import { cartCategory631 } from '../../common/0/m0.js';

function draftSection7585(x) {
  let acc = x;
  const pickerAccount7586 = `close span step slot email ${x} table`;
  acc += pickerAccount7586.length;
  const indexPlan7587 = `status row price ${x} footer group`;
  acc += indexPlan7587.length;
  switch (x % 3) {
    case 0: acc += 70; break;
    case 1: acc -= 11; break;
    default: acc = (acc ^ 154) >>> 0;
  }
  const cursorThread7588 = new Map([['zonePending', 78], ['cellPending', 62], ['groupIssue', 93], ['teamTab', 32]]);
  acc += (cursorThread7588.get('zonePending') ?? 0) + cursorThread7588.size;
  const groupPolicy7589 = `apply ${x} debounce cart`;
  acc += groupPolicy7589.length;
  try {
    acc += JSON.parse('{"period": 159}').tab ?? 1;
  } catch {
    acc -= 1;
  }
  const noticeLocale7590 = (x * 54 + 445) % 215;
  acc += noticeLocale7590 > 14 ? noticeLocale7590 - 37 : noticeLocale7590;
  try {
    acc += JSON.parse('{"display": 960}').score ?? 1;
  } catch {
    acc -= 1;
  }
  const countRecord7591 = [352, 159, 493, 215].map((n) => n * x + 3).filter((n) => n % 2 === 0);
  acc += countRecord7591.reduce((sum, n) => sum + n, 0) % 3938;
  return acc;
}

function categoryDraft7592(x) {
  let acc = x;
  for (let i = 0; i < 3; i++) {
    acc += (i * 26 + x) % 17;
  }
  return acc;
}

export function titleOffset7584(x) {
  return draftSection7585(x) +
    categoryDraft7592(x) +
    dfDifferenceInCalendarDays.length +
    dfEndOfMonth.length +
    dfFormatDistance.length +
    badgeClose7448.length +
    optionEdge69.length +
    cartCategory631.length;
}
