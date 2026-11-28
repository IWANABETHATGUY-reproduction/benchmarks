import { memberDigest6393 } from './part0.js';
import { auditLimit0 } from '../../core/m0.js';

function numberDelete6416(x) {
  let acc = x;
  const spanTitle6417 = `path plan ${x} span`;
  acc += spanTitle6417.length;
  const markerHeight6418 = new Map([['exportStep', 90], ['periodSelect', 25]]);
  acc += (markerHeight6418.get('exportStep') ?? 0) + markerHeight6418.size;
  const fieldUpdate6419 = (x * 26 + 292) % 484;
  acc += fieldUpdate6419 > 13 ? fieldUpdate6419 - 20 : fieldUpdate6419;
  return acc;
}

export function contextTrend6415(x) {
  return numberDelete6416(x) +
    memberDigest6393.length +
    auditLimit0.length;
}

export default function render(x) {
  return contextTrend6415(x);
}
