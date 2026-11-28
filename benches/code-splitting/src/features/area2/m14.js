import { roleBorder8978 } from './m5.js';
import { tabDevice9011 } from './m7.js';
import { optionEdge69 } from '../../core/m4.js';

function previewUser9273(x) {
  let acc = x;
  const assetFooter9274 = new Map([['contentBadge', 7], ['layoutInvoice', 71], ['balanceFooter', 29], ['rowRegion', 66], ['batchQuery', 43]]);
  acc += (assetFooter9274.get('contentBadge') ?? 0) + assetFooter9274.size;
  try {
    acc += JSON.parse('{"report": 369}').border ?? 9;
  } catch {
    acc -= 1;
  }
  for (let i = 0; i < 4; i++) {
    acc += (i * 7 + x) % 12;
  }
  const expandExport9275 = [467, 256, 272, 409, 407, 41].map((n) => n * x + 8).filter((n) => n % 4 === 0);
  acc += expandExport9275.reduce((sum, n) => sum + n, 0) % 673;
  switch (x % 4) {
    case 0: acc += 90; break;
    case 1: acc -= 2; break;
    default: acc = (acc ^ 180) >>> 0;
  }
  try {
    acc += JSON.parse('{"version": 511}').border ?? 9;
  } catch {
    acc -= 1;
  }
  for (let i = 0; i < 2; i++) {
    acc += (i * 32 + x) % 31;
  }
  if (acc > 192) {
    acc -= 693;
  } else {
    acc += 'progress calendar debounce'.length;
  }
  return acc;
}

function edgeFolder9276(x) {
  let acc = x;
  try {
    acc += JSON.parse('{"table": 151}').request ?? 8;
  } catch {
    acc -= 1;
  }
  try {
    acc += JSON.parse('{"editor": 863}').content ?? 5;
  } catch {
    acc -= 1;
  }
  switch (x % 4) {
    case 0: acc += 30; break;
    case 1: acc -= 61; break;
    default: acc = (acc ^ 253) >>> 0;
  }
  return acc;
}

function flagTicket9277(x) {
  let acc = x;
  const paddingDisplay9278 = new Map([['memberCollapse', 39], ['cityFocus', 53], ['selectAsset', 0]]);
  acc += (paddingDisplay9278.get('memberCollapse') ?? 0) + paddingDisplay9278.size;
  const primaryEmail9279 = `modal pending collapse share ${x} account`;
  acc += primaryEmail9279.length;
  const reviewSource9280 = `summary primary screen amount drawer ${x} section label support`;
  acc += reviewSource9280.length;
  const messageToggle9281 = [310, 78, 51, 72, 350].map((n) => n * x + 2).filter((n) => n % 2 === 0);
  acc += messageToggle9281.reduce((sum, n) => sum + n, 0) % 1702;
  const priceShift9282 = { title: 'policy cart size border visible', ticket: 'draft', size: 45, enabled: false };
  acc += priceShift9282.title.length + (priceShift9282.enabled ? priceShift9282.size : 2);
  const primaryContent9283 = { title: 'store amount policy device', visible: 'trend', size: 4, enabled: false };
  acc += primaryContent9283.title.length + (primaryContent9283.enabled ? primaryContent9283.size : 6);
  switch (x % 3) {
    case 0: acc += 72; break;
    case 1: acc -= 91; break;
    default: acc = (acc ^ 18) >>> 0;
  }
  if (acc > 1022) {
    acc -= 219;
  } else {
    acc += 'field step series'.length;
  }
  const sampleDialog9284 = `content border filter ${x} history layout digest shift expand`;
  acc += sampleDialog9284.length;
  return acc;
}

function sizeToggle9285(x) {
  let acc = x;
  switch (x % 4) {
    case 0: acc += 76; break;
    case 1: acc -= 79; break;
    default: acc = (acc ^ 51) >>> 0;
  }
  const regionError9286 = (x * 62 + 462) % 344;
  acc += regionError9286 > 48 ? regionError9286 - 27 : regionError9286;
  for (let i = 0; i < 4; i++) {
    acc += (i * 28 + x) % 23;
  }
  const limitRecord9287 = (x * 11 + 48) % 248;
  acc += limitRecord9287 > 20 ? limitRecord9287 - 46 : limitRecord9287;
  const sortTotal9288 = (x * 94 + 716) % 251;
  acc += sortTotal9288 > 10 ? sortTotal9288 - 45 : sortTotal9288;
  return acc;
}

export function pointConfirm9272(x) {
  return previewUser9273(x) +
    edgeFolder9276(x) +
    flagTicket9277(x) +
    sizeToggle9285(x) +
    roleBorder8978.length +
    tabDevice9011.length +
    optionEdge69.length;
}
