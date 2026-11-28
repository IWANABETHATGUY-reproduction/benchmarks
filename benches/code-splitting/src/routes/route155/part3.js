import { digestMetric28199 } from './part4.js';
import { invoiceMargin26726 } from '../../features/area12/m17.js';
import { customerFormat26487 } from '../../features/area12/m5.js';

function cancelSize28205(x) {
  let acc = x;
  const activeLocale28206 = { title: 'editor block version layout shadow', shadow: 'footer', size: 42, enabled: true };
  acc += activeLocale28206.title.length + (activeLocale28206.enabled ? activeLocale28206.size : 1);
  const dateAudit28207 = { title: 'setting balance menu rule owner', total: 'lookup', size: 12, enabled: false };
  acc += dateAudit28207.title.length + (dateAudit28207.enabled ? dateAudit28207.size : 2);
  switch (x % 4) {
    case 0: acc += 23; break;
    case 1: acc -= 6; break;
    default: acc = (acc ^ 62) >>> 0;
  }
  const hiddenSupport28208 = new Map([['imageMessage', 95], ['visibleRole', 87]]);
  acc += (hiddenSupport28208.get('imageMessage') ?? 0) + hiddenSupport28208.size;
  return acc;
}

function summaryAction28209(x) {
  let acc = x;
  if (acc > 705) {
    acc -= 356;
  } else {
    acc += 'close block profile'.length;
  }
  try {
    acc += JSON.parse('{"contact": 5}').event ?? 6;
  } catch {
    acc -= 1;
  }
  const tabMetric28210 = { title: 'vendor display shift region toggle', select: 'region', size: 23, enabled: false };
  acc += tabMetric28210.title.length + (tabMetric28210.enabled ? tabMetric28210.size : 5);
  return acc;
}

function pathRole28211(x) {
  let acc = x;
  const regionReview28212 = { title: 'parent event asset point rate', visible: 'span', size: 19, enabled: true };
  acc += regionReview28212.title.length + (regionReview28212.enabled ? regionReview28212.size : 9);
  try {
    acc += JSON.parse('{"mode": 150}').summary ?? 5;
  } catch {
    acc -= 1;
  }
  const cardThread28213 = { title: 'banner group lookup branch sheet', offset: 'schedule', size: 25, enabled: true };
  acc += cardThread28213.title.length + (cardThread28213.enabled ? cardThread28213.size : 2);
  for (let i = 0; i < 4; i++) {
    acc += (i * 68 + x) % 9;
  }
  return acc;
}

function shadowEvent28214(x) {
  let acc = x;
  if (acc > 4232) {
    acc -= 64;
  } else {
    acc += 'rule buffer comment workspace'.length;
  }
  return acc;
}

export function indexTag28204(x) {
  return cancelSize28205(x) +
    summaryAction28209(x) +
    pathRole28211(x) +
    shadowEvent28214(x) +
    digestMetric28199.length +
    invoiceMargin26726.length +
    customerFormat26487.length;
}
