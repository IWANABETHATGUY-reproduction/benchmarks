import { headerQuery26418 } from './m0.js';
import { cursorToken87 } from '../../core/m5.js';

function summarySheet26930(x) {
  let acc = x;
  const tagCancel26931 = `page number number ${x} merge cursor route screen badge`;
  acc += tagCancel26931.length;
  const rowPrice26932 = (x * 30 + 727) % 282;
  acc += rowPrice26932 > 164 ? rowPrice26932 - 26 : rowPrice26932;
  return acc;
}

export function visibleQuota26929(x) {
  return summarySheet26930(x) +
    headerQuery26418.length +
    cursorToken87.length;
}
