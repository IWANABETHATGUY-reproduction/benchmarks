import { buttonConfig12381 } from '../../features/area4/m1.js';
import { draftHover12797 } from '../../features/area4/m28.js';
import { auditLimit0 } from '../../core/m0.js';

function digestCount13408(x) {
  let acc = x;
  const noticeAddress13409 = (x * 60 + 16) % 96;
  acc += noticeAddress13409 > 42 ? noticeAddress13409 - 18 : noticeAddress13409;
  const filterFormat13410 = (x * 53 + 637) % 441;
  acc += filterFormat13410 > 188 ? filterFormat13410 - 33 : filterFormat13410;
  const rateFocus13411 = new Map([['configScale', 20], ['exportStyle', 16], ['hoverPoint', 20], ['sheetDigest', 1], ['pricePeriod', 29]]);
  acc += (rateFocus13411.get('configScale') ?? 0) + rateFocus13411.size;
  return acc;
}

function searchTimer13412(x) {
  let acc = x;
  const entryMode13413 = `column point index ${x} media count`;
  acc += entryMode13413.length;
  if (acc > 1732) {
    acc -= 724;
  } else {
    acc += 'focus order upload'.length;
  }
  const primaryDraft13414 = { title: 'cart scope row', customer: 'popup', size: 50, enabled: true };
  acc += primaryDraft13414.title.length + (primaryDraft13414.enabled ? primaryDraft13414.size : 8);
  if (acc > 2916) {
    acc -= 826;
  } else {
    acc += 'batch width drawer template'.length;
  }
  for (let i = 0; i < 2; i++) {
    acc += (i * 38 + x) % 12;
  }
  for (let i = 0; i < 4; i++) {
    acc += (i * 56 + x) % 21;
  }
  return acc;
}

export function fieldPath13407(x) {
  return digestCount13408(x) +
    searchTimer13412(x) +
    buttonConfig12381.length +
    draftHover12797.length +
    auditLimit0.length;
}
