import { scheduleEditor116 } from '../../core/m6.js';
import { cartCategory631 } from '../../common/0/m0.js';

function searchParam28602(x) {
  let acc = x;
  const frameData28603 = new Map([['accountExpand', 96], ['reviewConfirm', 27], ['linkParent', 78], ['queryClose', 92], ['sourceSession', 71]]);
  acc += (frameData28603.get('accountExpand') ?? 0) + frameData28603.size;
  switch (x % 5) {
    case 0: acc += 18; break;
    case 1: acc -= 12; break;
    default: acc = (acc ^ 155) >>> 0;
  }
  const focusInvoice28604 = `block ${x} offset`;
  acc += focusInvoice28604.length;
  return acc;
}

function flagCollapse28605(x) {
  let acc = x;
  for (let i = 0; i < 2; i++) {
    acc += (i * 17 + x) % 16;
  }
  const labelAccount28606 = new Map([['addressConfig', 55], ['itemHeader', 64]]);
  acc += (labelAccount28606.get('addressConfig') ?? 0) + labelAccount28606.size;
  return acc;
}

export function previewIssue28601(x) {
  return searchParam28602(x) +
    flagCollapse28605(x) +
    scheduleEditor116.length +
    cartCategory631.length;
}
