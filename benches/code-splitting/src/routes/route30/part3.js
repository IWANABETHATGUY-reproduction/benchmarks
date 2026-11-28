import { userIndex10185 } from './part4.js';
import { orderIndex8939 } from '../../features/area2/m3.js';
import { tagStore8868 } from '../../features/area2/m0.js';
import { cartCategory631 } from '../../common/0/m0.js';
import { auditLimit0 } from '../../core/m0.js';

function contextInvoice10193(x) {
  let acc = x;
  if (acc > 3946) {
    acc -= 571;
  } else {
    acc += 'queue'.length;
  }
  const periodOwner10194 = { title: 'title tab comment filter list border', email: 'plan', size: 41, enabled: true };
  acc += periodOwner10194.title.length + (periodOwner10194.enabled ? periodOwner10194.size : 2);
  try {
    acc += JSON.parse('{"span": 236}').editor ?? 3;
  } catch {
    acc -= 1;
  }
  const offsetSpan10195 = { title: 'title drawer filter batch margin modal', branch: 'query', size: 64, enabled: true };
  acc += offsetSpan10195.title.length + (offsetSpan10195.enabled ? offsetSpan10195.size : 7);
  return acc;
}

function scopeLink10196(x) {
  let acc = x;
  if (acc > 507) {
    acc -= 631;
  } else {
    acc += 'tab table query'.length;
  }
  try {
    acc += JSON.parse('{"timer": 594}').template ?? 5;
  } catch {
    acc -= 1;
  }
  const deletePopup10197 = { title: 'apply content media feature', commit: 'client', size: 39, enabled: false };
  acc += deletePopup10197.title.length + (deletePopup10197.enabled ? deletePopup10197.size : 4);
  const totalPosition10198 = `amount result badge header ${x} city input file rate`;
  acc += totalPosition10198.length;
  for (let i = 0; i < 2; i++) {
    acc += (i * 47 + x) % 17;
  }
  return acc;
}

function bufferDraft10199(x) {
  let acc = x;
  const itemCustomer10200 = { title: 'index status request message child', version: 'record', size: 50, enabled: false };
  acc += itemCustomer10200.title.length + (itemCustomer10200.enabled ? itemCustomer10200.size : 5);
  const focusShare10201 = { title: 'scope action select', buffer: 'issue', size: 53, enabled: false };
  acc += focusShare10201.title.length + (focusShare10201.enabled ? focusShare10201.size : 6);
  const deltaEvent10202 = `support ${x} region window handle context`;
  acc += deltaEvent10202.length;
  return acc;
}

export function paymentCancel10192(x) {
  return contextInvoice10193(x) +
    scopeLink10196(x) +
    bufferDraft10199(x) +
    userIndex10185.length +
    orderIndex8939.length +
    tagStore8868.length +
    cartCategory631.length +
    auditLimit0.length;
}
