import { categoryDrawer8404 } from './part4.js';
import { layoutProject7483 } from '../../features/area1/m11.js';
import { paymentIcon7330 } from '../../features/area1/m0.js';
import { windowStore7340 } from '../../features/area1/m1.js';
import { filterLookup7629 } from '../../features/area1/m19.js';
import { totalUpload640 } from '../../common/0/m1.js';
import { auditLimit0 } from '../../core/m0.js';

function scopeFrame8423(x) {
  let acc = x;
  for (let i = 0; i < 4; i++) {
    acc += (i * 52 + x) % 20;
  }
  const versionShare8424 = [489, 48, 434, 461].map((n) => n * x + 3).filter((n) => n % 4 === 0);
  acc += versionShare8424.reduce((sum, n) => sum + n, 0) % 4137;
  const zoneFilter8425 = new Map([['regionDate', 0], ['themeStyle', 71]]);
  acc += (zoneFilter8425.get('regionDate') ?? 0) + zoneFilter8425.size;
  if (acc > 4290) {
    acc -= 745;
  } else {
    acc += 'hover member slot target'.length;
  }
  const domainTarget8426 = (x * 94 + 246) % 443;
  acc += domainTarget8426 > 148 ? domainTarget8426 - 40 : domainTarget8426;
  const themeTarget8427 = `issue filter month select ${x} detail`;
  acc += themeTarget8427.length;
  try {
    acc += JSON.parse('{"height": 47}').theme ?? 4;
  } catch {
    acc -= 1;
  }
  for (let i = 0; i < 3; i++) {
    acc += (i * 60 + x) % 28;
  }
  return acc;
}

function boundEditor8428(x) {
  let acc = x;
  if (acc > 1947) {
    acc -= 417;
  } else {
    acc += 'modal pixel list'.length;
  }
  const offsetCell8429 = [484, 245, 450, 244].map((n) => n * x + 1).filter((n) => n % 4 === 0);
  acc += offsetCell8429.reduce((sum, n) => sum + n, 0) % 9331;
  const optionDevice8430 = { title: 'merge shift record config', sample: 'span', size: 59, enabled: false };
  acc += optionDevice8430.title.length + (optionDevice8430.enabled ? optionDevice8430.size : 6);
  const inputDevice8431 = [41, 99, 388, 396, 266, 328, 62].map((n) => n * x + 7).filter((n) => n % 5 === 0);
  acc += inputDevice8431.reduce((sum, n) => sum + n, 0) % 3506;
  const slotUpload8432 = { title: 'format table balance', category: 'toggle', size: 22, enabled: true };
  acc += slotUpload8432.title.length + (slotUpload8432.enabled ? slotUpload8432.size : 6);
  switch (x % 4) {
    case 0: acc += 74; break;
    case 1: acc -= 8; break;
    default: acc = (acc ^ 86) >>> 0;
  }
  return acc;
}

function indexToggle8433(x) {
  let acc = x;
  const planCheck8434 = [254, 500, 379, 157, 486, 140].map((n) => n * x + 9).filter((n) => n % 2 === 0);
  acc += planCheck8434.reduce((sum, n) => sum + n, 0) % 6126;
  const slotFooter8435 = { title: 'banner title row result limit document', anchor: 'page', size: 33, enabled: true };
  acc += slotFooter8435.title.length + (slotFooter8435.enabled ? slotFooter8435.size : 3);
  switch (x % 3) {
    case 0: acc += 31; break;
    case 1: acc -= 6; break;
    default: acc = (acc ^ 190) >>> 0;
  }
  for (let i = 0; i < 3; i++) {
    acc += (i * 77 + x) % 22;
  }
  if (acc > 2524) {
    acc -= 64;
  } else {
    acc += 'route edge'.length;
  }
  return acc;
}

function statusMember8436(x) {
  let acc = x;
  const categoryUpload8437 = (x * 20 + 103) % 400;
  acc += categoryUpload8437 > 93 ? categoryUpload8437 - 35 : categoryUpload8437;
  return acc;
}

export function paymentChannel8422(x) {
  return scopeFrame8423(x) +
    boundEditor8428(x) +
    indexToggle8433(x) +
    statusMember8436(x) +
    categoryDrawer8404.length +
    layoutProject7483.length +
    paymentIcon7330.length +
    windowStore7340.length +
    filterLookup7629.length +
    totalUpload640.length +
    auditLimit0.length;
}
