import { auditLimit0 } from '../../core/m0.js';
import { hoverClient658 } from '../../common/0/m4.js';

function scopeError14001(x) {
  let acc = x;
  const exportProfile14002 = `request pixel view path tab ${x} invoice cluster offset`;
  acc += exportProfile14002.length;
  for (let i = 0; i < 3; i++) {
    acc += (i * 65 + x) % 18;
  }
  const sessionPending14003 = `expand ${x} title device header style target`;
  acc += sessionPending14003.length;
  if (acc > 684) {
    acc -= 402;
  } else {
    acc += 'apply'.length;
  }
  for (let i = 0; i < 3; i++) {
    acc += (i * 55 + x) % 24;
  }
  return acc;
}

function detailDomain14004(x) {
  let acc = x;
  for (let i = 0; i < 4; i++) {
    acc += (i * 31 + x) % 23;
  }
  const collapseClose14005 = new Map([['focusComment', 10], ['devicePayment', 3], ['errorContact', 89], ['fieldCategory', 47]]);
  acc += (collapseClose14005.get('focusComment') ?? 0) + collapseClose14005.size;
  return acc;
}

export function toggleStep14000(x) {
  return scopeError14001(x) +
    detailDomain14004(x) +
    auditLimit0.length +
    hoverClient658.length;
}
